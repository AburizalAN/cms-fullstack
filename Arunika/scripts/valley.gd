@tool
extends Node3D

const LANDSCAPE := preload("res://assets/landscape.gdshader")

func _ready() -> void:
	for part in $Diorama.find_children("*","MeshInstance3D",true,false):
		var surface := ShaderMaterial.new()
		surface.shader = LANDSCAPE
		if part.name == &"Valley water": surface.set_shader_parameter("surface_type",1)
		if part.name == &"Falls": surface.set_shader_parameter("surface_type",2)
		part.material_override = surface
