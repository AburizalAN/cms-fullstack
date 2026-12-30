extends CharacterBody3D

const Forms = preload("res://scripts/forms.gd")
const SPEED := 4.8
const DASH_COOLDOWN := 1.45
var health := 5
var invulnerable := 0.0
var dash_timer := 0.0
var dash_left := 0.0
var fire_left := 0.0
var firing := false
var dash_vector := Vector3.ZERO
var aim := Vector3(.45,0,.89)
var target_distance := 8.0
var pointer := Vector2.ZERO
var tracking := false
var active := false
var animation: AnimationPlayer
@onready var game = get_parent()
@onready var facing: Node3D = $Facing

func _ready() -> void:
	animation = $Facing/Robot.find_child("AnimationPlayer", true, false) as AnimationPlayer
	if animation:
		for clip in ["Idle", "Run"]:
			if animation.has_animation(clip):
				animation.get_animation(clip).loop_mode = Animation.LOOP_LINEAR
		play_clip("Idle")
	# Pulse emitter at the robot's right hand, facing local +Z.
	Forms.block(facing, Vector3(-.66,.91,.22), Vector3(.31,.30,.53), "354b5b")
	Forms.block(facing, Vector3(-.66,.95,.48), Vector3(.23,.19,.09), "68e3ea", true)

func play_clip(clip: String) -> void:
	if animation and animation.has_animation(clip) and animation.current_animation != clip:
		animation.play(clip,.13)

func _unhandled_input(event: InputEvent) -> void:
	if game.state != "play":
		return
	if event is InputEventMouseMotion:
		pointer = event.position
		tracking = true
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		pointer = event.position
		firing = event.pressed
		tracking = true
		if firing: active = true
	if event is InputEventKey and event.physical_keycode == KEY_SPACE and event.pressed and not event.echo:
		if dash_timer <= 0:
			var movement := movement_direction()
			dash_vector = movement if movement.length_squared() > .01 else aim
			dash_timer = DASH_COOLDOWN
			dash_left = .17
			invulnerable = maxf(invulnerable, .2)
			active = true
			game.sound("dash")

func movement_direction() -> Vector3:
	var keys := Input.get_vector("west","east","north","south")
	var cam: Camera3D = game.camera
	var right := cam.global_basis.x
	var down := Vector3(cam.global_basis.z.x,0,cam.global_basis.z.z).normalized()
	return right * keys.x + down * keys.y

func _physics_process(dt: float) -> void:
	if game.state != "play":
		return
	invulnerable = maxf(0, invulnerable-dt)
	fire_left = maxf(0,fire_left-dt)
	dash_timer = maxf(0,dash_timer-dt)
	dash_left = maxf(0,dash_left-dt)
	var movement := movement_direction()
	if movement.length_squared() > .01:
		active = true
	if tracking:
		var cam: Camera3D = game.camera
		var mouse := pointer
		var hit = Plane(Vector3.UP,global_position.y+.95).intersects_ray(cam.project_ray_origin(mouse),cam.project_ray_normal(mouse))
		if hit != null:
			var flat: Vector3 = hit-global_position
			flat.y = 0
			if flat.length_squared()>.05:
				aim = flat.normalized()
				target_distance = flat.length()
	elif movement.length_squared() > .01:
		aim = movement.normalized()
	facing.rotation.y = lerp_angle(facing.rotation.y,atan2(aim.x,aim.z),1-exp(-23*dt))
	var step := dash_vector*15.0 if dash_left>0 else movement*SPEED
	velocity = Vector3(step.x,-2,step.z)
	move_and_slide()
	play_clip("Run" if step.length_squared()>0.1 else "Idle")
	facing.visible = invulnerable < .02 or fmod(invulnerable,.16) < .11
	if firing and fire_left <= 0:
		fire_left = .18
		var center := global_position + Vector3.UP*.97
		var origin := facing.to_global(Vector3(-.66,.97,.55))
		var query := PhysicsRayQueryParameters3D.create(center,origin,6)
		var obstruction := get_world_3d().direct_space_state.intersect_ray(query)
		if not obstruction.is_empty(): origin = center
		var target := center+aim*maxf(1.0,target_distance)
		game.shoot(origin,(target-origin).normalized(),true)
		game.sound("pulse")

func damage() -> void:
	if invulnerable > 0 or game.state != "play": return
	health -= 1
	invulnerable = .87
	game.hurt_flash = .35
	game.sound("hurt")
	if health <= 0: game.finish(false)
