extends Node3D

const Forms = preload("res://scripts/forms.gd")
const Drone = preload("res://scripts/drone.gd")
const GATE := Vector3(-4.1,0,-3.48)
const VIEW := Vector3(11.3,14.0,18.4)
const TOTAL := 3
const AUDIO := {
	"pulse": preload("res://assets/pulse.wav"), "dash": preload("res://assets/dash.wav"),
	"hurt": preload("res://assets/hurt.wav"), "enemy": preload("res://assets/enemy.wav"),
	"break": preload("res://assets/break.wav"), "core": preload("res://assets/core.wav"),
	"win": preload("res://assets/win.wav")
}
@onready var pilot = $Pilot
@onready var camera: Camera3D = $Camera
@onready var hud = $Interface/HUD
var state := "play"
var cores := 0
var kills := 0
var clock := 0.0
var hurt_flash := 0.0
var shots: Array[Dictionary] = []
var drops: Array[Node3D] = []
var drones: Array[Node3D] = []
var beacon := Node3D.new()
var sockets: Array[MeshInstance3D] = []
var aim_point := Vector3.ZERO
var sound_bank: Array[AudioStreamPlayer] = []
var sound_index := 0

func _ready() -> void:
	for pair in [["west",KEY_A,KEY_LEFT],["east",KEY_D,KEY_RIGHT],["north",KEY_W,KEY_UP],["south",KEY_S,KEY_DOWN]]:
		if not InputMap.has_action(pair[0]): InputMap.add_action(pair[0])
		for code in [pair[1],pair[2]]:
			var key := InputEventKey.new()
			key.physical_keycode = code
			InputMap.action_add_event(pair[0],key)
	aim_point = pilot.position*.72+Vector3(.75,.65,-.9)
	camera.position = aim_point+VIEW
	camera.look_at(aim_point)
	var sites := [Vector3(2.3,.03,-1.95),Vector3(5.28,.03,.82),Vector3(14.72,.03,-.80)]
	for i in range(sites.size()):
		var enemy := Drone.new()
		enemy.position = sites[i]
		enemy.phase = i*1.9
		add_child(enemy)
		drones.append(enemy)
	add_child(beacon)
	beacon.position = Vector3(-4.1,1.42,-4.34)
	for i in range(TOTAL):
		var socket := Forms.block(beacon,Vector3((i-1)*.38,0,0),Vector3(.23,.23,.10),"9a7854")
		socket.rotation.z = PI/4
		sockets.append(socket)
	for i in range(12):
		var channel := AudioStreamPlayer.new()
		channel.process_mode = Node.PROCESS_MODE_ALWAYS
		add_child(channel)
		sound_bank.append(channel)

func sound(id: String, gain := 1.0) -> void:
	var channel := sound_bank[sound_index]
	sound_index = (sound_index+1)%sound_bank.size()
	channel.stream = AUDIO[id]
	channel.volume_db = linear_to_db(.36*gain)
	channel.play()

func shoot(origin: Vector3, direction: Vector3, friendly: bool) -> void:
	var holder := Node3D.new()
	add_child(holder)
	holder.position = origin
	holder.look_at(origin+direction,Vector3.UP)
	var color := "58eaec" if friendly else "ff8058"
	Forms.block(holder,Vector3.ZERO,Vector3(.11,.11,.55 if friendly else .29),color,true)
	Forms.block(holder,Vector3(0,0,-.12),Vector3(.065,.065,.25),"fff2d5",true)
	shots.append({"node":holder,"dir":direction,"friendly":friendly,"life":1.35 if friendly else 2.3})

func _physics_process(dt: float) -> void:
	if state != "play": return
	clock += dt
	hurt_flash = maxf(0,hurt_flash-dt)
	for i in range(shots.size()-1,-1,-1):
		var shot := shots[i]
		var holder: Node3D = shot.node
		var end: Vector3 = holder.position+shot.dir*(21.0 if shot.friendly else 4.65)*dt
		var mask := 6 if shot.friendly else 3
		var query := PhysicsRayQueryParameters3D.create(holder.position,end,mask)
		var hit := get_world_3d().direct_space_state.intersect_ray(query)
		shot.life -= dt
		if not hit.is_empty() or shot.life <= 0:
			if not hit.is_empty():
				if shot.friendly and hit.collider.has_method("hit"): hit.collider.hit()
				elif not shot.friendly and hit.collider == pilot: pilot.damage()
				else: burst(hit.position,"e7cda0",3)
			holder.queue_free()
			shots.remove_at(i)
		else: holder.position = end
	for i in range(drops.size()-1,-1,-1):
		var core := drops[i]
		core.rotation.y += dt*1.9
		core.position.y = .82+sin(clock*3.0+i)*.14
		var flat := Vector2(pilot.position.x-core.position.x,pilot.position.z-core.position.z)
		if flat.length() < 1.65:
			core.position.x += flat.x*dt*6
			core.position.z += flat.y*dt*6
		if flat.length() < .80:
			cores += 1
			sound("core")
			burst(core.position,"a9ffe1",8)
			core.queue_free()
			drops.remove_at(i)
			sockets[cores-1].material_override = Forms.material("66f6d1",true)
			if cores == TOTAL:
				light_gate()
	if cores == TOTAL and pilot.position.distance_to(GATE)<1.55:
		finish(true)
	var target: Vector3 = pilot.position+Vector3(.64,.65,-1.09)
	aim_point = aim_point.lerp(target,1-exp(-5.0*dt))
	camera.position = aim_point+VIEW

func drop_core(pos: Vector3) -> void:
	kills += 1
	var core := Node3D.new()
	add_child(core)
	core.position = Vector3(pos.x,.85,pos.z)
	Forms.barrel(core,Vector3(0,-.18,0),0,.31,.40,"38b5ac",5,true)
	Forms.barrel(core,Vector3(0,.14,0),.31,.08,.25,"95f3d8",5,true)
	drops.append(core)

func light_gate() -> void:
	for x in [-1.15,1.15]:
		Forms.block(beacon,Vector3(x,.03,.05),Vector3(.07,2.8,.11),"68e8ce",true)
	Forms.block(beacon,Vector3(0,1.43,.05),Vector3(2.36,.08,.11),"68e8ce",true)

func burst(pos: Vector3, color: String, count: int) -> void:
	for i in range(count):
		var piece := Forms.block(self,pos,Vector3.ONE*.09,color,true)
		var offset := Vector3(randf_range(-.65,.65),randf_range(.06,.65),randf_range(-.65,.65))
		var tween := create_tween().set_parallel(true)
		tween.tween_property(piece,"position",pos+offset,.26)
		tween.tween_property(piece,"scale",Vector3.ONE*.04,.30)
		tween.chain().tween_callback(piece.queue_free)

func toggle_pause() -> void:
	if state == "play":
		state = "pause"
		pilot.firing = false
		get_tree().paused = true
	elif state == "pause":
		state = "play"
		get_tree().paused = false

func finish(won: bool) -> void:
	if state != "play": return
	state = "win" if won else "lost"
	pilot.firing = false
	if won: sound("win")
	get_tree().paused = true

func restart() -> void:
	get_tree().paused = false
	get_tree().reload_current_scene()
