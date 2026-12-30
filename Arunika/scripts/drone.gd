extends CharacterBody3D

const Forms = preload("res://scripts/forms.gd")
var hp := 3
var home: Vector3
var phase := 0.0
var elapsed := 0.0
var cooldown := 1.8
var flash := 0.0
var head := Node3D.new()
var faceplate: MeshInstance3D
var lens: MeshInstance3D
var ready_to_fire := false
@onready var game = get_parent()

func _ready() -> void:
	home = position
	collision_layer = 4
	collision_mask = 11
	var shape := CapsuleShape3D.new()
	shape.radius = .48
	shape.height = 1.42
	var hull := CollisionShape3D.new()
	hull.shape = shape
	hull.position.y = .74
	add_child(hull)
	add_child(head)
	for x in [-.29,.29]:
		Forms.barrel(self,Vector3(x,.25,.01),.13,.14,.37,"384457")
		Forms.block(self,Vector3(x,.11,.08),Vector3(.32,.18,.43),"526072")
	Forms.barrel(head,Vector3(0,.60,0),.34,.55,.28,"3a4759")
	Forms.barrel(head,Vector3(0,.96,0),.58,.58,.54,"8e96a3")
	Forms.barrel(head,Vector3(0,1.32,0),.58,.39,.19,"b5b3ae")
	Forms.block(head,Vector3(0,1.42,0),Vector3(.29,.06,.23),"c96c4c")
	faceplate = Forms.block(head,Vector3(0,1.0,.495),Vector3(.84,.44,.13),"273142")
	for x in [-.22,.22]:
		lens = Forms.barrel(head,Vector3(x,1.0,.585),.086,.086,.065,"ff6a59",8,true)
		lens.rotation.x = PI*.5
	for x in [-.55,.55]:
		var cap := Forms.barrel(head,Vector3(x,.96,0),.23,.23,.13,"454f60")
		cap.rotation.z = PI*.5
		var dot := Forms.barrel(head,Vector3(x*1.13,.96,0),.12,.12,.04,"f2955e",8,true)
		dot.rotation.z = PI*.5
	rotation.y = .55
	cooldown += phase*.25

func _physics_process(dt: float) -> void:
	if game.state != "play" or hp <= 0: return
	elapsed += dt
	flash = maxf(0,flash-dt)
	head.position.y = sin(elapsed*3+phase)*.045
	faceplate.material_override = Forms.material("ffa577",true) if flash > 0 else Forms.material("273142")
	var delta_to: Vector3 = game.pilot.global_position-global_position
	delta_to.y = 0
	var distance := delta_to.length()
	var direction := delta_to.normalized()
	if not game.pilot.active or distance>8.6:
		ready_to_fire = false
		cooldown = maxf(.65,cooldown)
		return
	rotation.y = lerp_angle(rotation.y,atan2(direction.x,direction.z),1-exp(-5*dt))
	var target := home + Vector3(cos(elapsed*.8+phase)*.70,0,sin(elapsed*.8+phase)*.46)
	var drift := (target-global_position)
	drift.y = 0
	velocity = drift.limit_length(1.05)
	velocity.y = -2
	move_and_slide()
	cooldown -= dt
	ready_to_fire = cooldown < .55
	if cooldown <= 0:
		cooldown = 2.25+fmod(phase,.65)
		var start := global_position+Vector3.UP*.98+direction*.55
		game.shoot(start,direction,false)
		game.sound("enemy",.45)

func hit() -> void:
	if hp<=0: return
	hp -= 1
	flash = .13
	game.burst(global_position+Vector3.UP,"ffaf67",5)
	if hp == 0:
		game.drop_core(global_position)
		game.sound("break")
		queue_free()
