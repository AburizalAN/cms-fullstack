extends Control

const INK := Color("#162f36")
const PANEL := Color("#142c32ed")
const EDGE := Color("#879a87")
const CREAM := Color("#fff2cc")
const AQUA := Color("#82e0ce")
const MUTED := Color("#b1c4b6")
const GOLD := Color("#f5c575")
var display_font := SystemFont.new()
var small_font := SystemFont.new()
var game
var pause_rect := Rect2()
var primary_rect := Rect2()
var retry_rect := Rect2()

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	game = get_parent().get_parent()
	display_font.font_names = PackedStringArray(["Bahnschrift","DejaVu Sans","Arial"])
	display_font.font_weight = 650
	small_font.font_names = PackedStringArray(["Cascadia Mono","Consolas","DejaVu Sans Mono"])
	small_font.font_weight = 600

func _process(_dt: float) -> void:
	if is_instance_valid(game) and is_instance_valid(game.pilot):
		var show_reticle: bool = game.state == "play" and game.pilot.tracking and not pause_rect.has_point(get_local_mouse_position())
		var mode := Input.MOUSE_MODE_HIDDEN if show_reticle else Input.MOUSE_MODE_VISIBLE
		if Input.mouse_mode != mode: Input.mouse_mode = mode
	queue_redraw()

func _exit_tree() -> void:
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func poly(points: Array, color: Color) -> void:
	draw_colored_polygon(PackedVector2Array(points),color)

func panel(r: Rect2, color: Color, trim: Color, cut := 9.0) -> void:
	var a := r.position
	var b := r.end
	var path := PackedVector2Array([a+Vector2(cut,0),Vector2(b.x,a.y),b-Vector2(0,cut),b-Vector2(cut,0),Vector2(a.x,b.y),a+Vector2(0,cut)])
	draw_colored_polygon(path,color)
	path.append(path[0])
	draw_polyline(path,trim,1.0,true)

func words(at: Vector2, value: String, px: int, color := CREAM, mono := false, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	draw_string(small_font if mono else display_font,at,value,align,width,px,color)

func gem(p: Vector2, radius: float, color: Color) -> void:
	poly([p+Vector2(0,-radius),p+Vector2(radius*.76,-radius*.15),p+Vector2(0,radius),p+Vector2(-radius*.76,-radius*.15)],color)
	poly([p+Vector2(0,-radius),p+Vector2(radius*.76,-radius*.15),p+Vector2(1,0)],color.lightened(.40))
	poly([p+Vector2(-radius*.76,-radius*.15),p+Vector2(1,0),p+Vector2(0,radius)],color.darkened(.28))

func portrait(p: Vector2) -> void:
	draw_circle(p,28,Color("#10272d"),true,-1,true)
	draw_arc(p,28,0,TAU,56,EDGE,1,true)
	draw_arc(p,25,-2.65,-.45,24,AQUA,2,true)
	poly([p+Vector2(-16,1),p+Vector2(-15,-9),p+Vector2(-8,-17),p+Vector2(7,-18),p+Vector2(16,-11),p+Vector2(19,-1),p+Vector2(15,9),p+Vector2(5,14),p+Vector2(-9,12)],Color("#d4e1d6"))
	poly([p+Vector2(-15,-7),p+Vector2(-5,-10),p+Vector2(14,-8),p+Vector2(16,1),p+Vector2(10,7),p+Vector2(-5,7),p+Vector2(-13,3)],Color("#213b4c"))
	for x in [-6,7]:
		draw_line(p+Vector2(x,-3),p+Vector2(x+1,2),AQUA,3.5,true)
	draw_line(p+Vector2(-10,13),p+Vector2(9,15),Color("#6faea7"),3,true)

func _draw() -> void:
	if not is_instance_valid(game) or not is_instance_valid(game.pilot): return
	var w := size.x
	var h := size.y
	var pilot = game.pilot
	var top := Rect2(24,23,222,72)
	panel(top,PANEL,EDGE)
	portrait(Vector2(62,59))
	words(Vector2(100,45),"UNIT  /  07",12,AQUA,true)
	words(Vector2(99,68),"ARUNIKA",23)
	for i in range(5):
		draw_rect(Rect2(100+i*24,77,20,5),GOLD if i<pilot.health else Color("#4c5c59"))
	pause_rect = Rect2(w-67,24,43,43)
	panel(pause_rect,PANEL,EDGE,7)
	for x in [15,24]:draw_rect(Rect2(pause_rect.position+Vector2(x,13),Vector2(4,17)),CREAM)
	var core_box := Rect2(w-231,24,152,43)
	panel(core_box,PANEL,EDGE,7)
	gem(core_box.position+Vector2(21,22),12,AQUA)
	words(core_box.position+Vector2(40,26),"INTI",12,MUTED,true)
	words(core_box.position+Vector2(84,29),"%d / 3" % game.cores,20)
	# Project signals into screen space so each chassis has a health indicator.
	for drone in game.drones:
		if not is_instance_valid(drone) or drone.hp<=0:continue
		var world: Vector3 = drone.global_position+Vector3.UP*1.69
		if game.camera.is_position_behind(world):continue
		var p: Vector2 = game.camera.unproject_position(world)
		draw_rect(Rect2(p-Vector2(15,2.5),Vector2(30,5)),INK)
		for i in range(drone.hp):
			draw_rect(Rect2(p+Vector2(-13+i*9,-1),Vector2(8,2)),GOLD if drone.ready_to_fire else Color("#ef8973"))
	var dock := Rect2(24,h-91,336,66)
	panel(dock,PANEL,EDGE)
	draw_rect(Rect2(dock.position+Vector2(0,13),Vector2(3,40)),GOLD)
	words(dock.position+Vector2(17,21),"SEKTOR 01   /   LEMBAH EMBUN",12,GOLD,true)
	var instruction := "Kalahkan drone penjaga"
	if game.cores == 3: instruction = "Kembali ke gerbang relai"
	elif game.kills == 3 or game.kills>game.cores: instruction = "Ambil inti yang terjatuh"
	words(dock.position+Vector2(17,49),instruction,21)
	var keys_box := Rect2(w-340,h-67,316,42)
	panel(keys_box,PANEL,EDGE,7)
	words(keys_box.position+Vector2(13,26),"WASD",13,AQUA,true)
	words(keys_box.position+Vector2(56,26),"Gerak",15)
	words(keys_box.position+Vector2(112,26),"LMB",13,AQUA,true)
	words(keys_box.position+Vector2(144,26),"Laser",15)
	words(keys_box.position+Vector2(198,26),"SPASI",13,GOLD if pilot.dash_timer>0 else AQUA,true)
	words(keys_box.position+Vector2(250,26),"Dash",15)
	if pilot.dash_timer>0:
		draw_rect(Rect2(keys_box.position+Vector2(198,32),Vector2(69*(1-pilot.dash_timer/pilot.DASH_COOLDOWN),2)),GOLD)
	if game.hurt_flash>0: draw_rect(Rect2(Vector2.ZERO,size),Color(1,.23,.14,game.hurt_flash*.4))
	if game.state != "play": draw_menu()
	elif pilot.tracking and not pause_rect.has_point(get_local_mouse_position()):
		var p := get_local_mouse_position()
		for i in range(4):
			var d := Vector2.RIGHT.rotated(i*PI/2)
			draw_line(p+d*5,p+d*10,INK,3,true)
			draw_line(p+d*5,p+d*10,CREAM,1.2,true)

func draw_menu() -> void:
	draw_rect(Rect2(Vector2.ZERO,size),Color("#0a1e26a8"))
	var p := (size-Vector2(486,264))*.5
	panel(Rect2(p,Vector2(486,264)),Color("#19343afc"),EDGE,16)
	draw_rect(Rect2(p+Vector2(25,29),Vector2(28,3)),GOLD)
	words(p+Vector2(65,35),"ARUNIKA   /   LEMBAH EMBUN",13,AQUA,true)
	var lines: Array = {
		"pause":["Misi dijeda","Tiga inti penjaga memberi daya pada gerbang.","Lanjutkan misi"],
		"win":["Gerbang menyala","Ketiga inti terpasang. Jalur lembah terbuka.","Main lagi"],
		"lost":["Daya robot habis","Hindari pulsa jingga dengan dash saat drone membidik.","Coba lagi"]
	}[game.state]
	words(p+Vector2(27,102),lines[0],42)
	words(p+Vector2(28,140),lines[1],16,MUTED)
	primary_rect = Rect2(p+Vector2(28,180),Vector2(203,47))
	panel(primary_rect,GOLD.lightened(.12) if primary_rect.has_point(get_local_mouse_position()) else GOLD,GOLD,7)
	words(primary_rect.position+Vector2(0,31),lines[2],19,INK,false,HORIZONTAL_ALIGNMENT_CENTER,primary_rect.size.x)
	retry_rect = Rect2()
	if game.state == "pause":
		retry_rect = Rect2(p+Vector2(245,180),Vector2(185,47))
		panel(retry_rect,PANEL,EDGE,7)
		words(retry_rect.position+Vector2(0,31),"Mulai ulang",18,CREAM,false,HORIZONTAL_ALIGNMENT_CENTER,retry_rect.size.x)

func _input(event: InputEvent) -> void:
	var viewport := get_viewport()
	if not is_instance_valid(game):return
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_ESCAPE:
			game.toggle_pause()
			viewport.set_input_as_handled()
		elif event.keycode in [KEY_ENTER,KEY_KP_ENTER] and game.state != "play":
			activate()
			viewport.set_input_as_handled()
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
		var p := get_local_mouse_position()
		if game.state == "play" and pause_rect.has_point(p):
			game.toggle_pause()
		elif game.state != "play" and primary_rect.has_point(p): activate()
		elif game.state == "pause" and retry_rect.has_point(p):game.restart()
		else:return
		viewport.set_input_as_handled()

func activate() -> void:
	if game.state == "pause":game.toggle_pause()
	else:game.restart()
