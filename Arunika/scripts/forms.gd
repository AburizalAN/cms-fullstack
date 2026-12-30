extends RefCounted

static var materials: Dictionary = {}

static func material(color: String, luminous := false) -> StandardMaterial3D:
	var key := color + str(luminous)
	if not materials.has(key):
		var mat := StandardMaterial3D.new()
		mat.albedo_color = Color(color)
		mat.roughness = 0.72
		if luminous:
			mat.emission_enabled = true
			mat.emission = Color(color)
			mat.emission_energy_multiplier = 0.65
		materials[key] = mat
	return materials[key]

static func mesh(parent: Node3D, shape: Mesh, pos: Vector3, color: String, luminous := false) -> MeshInstance3D:
	var item := MeshInstance3D.new()
	item.mesh = shape
	item.material_override = material(color, luminous)
	item.position = pos
	parent.add_child(item)
	return item

static func block(parent: Node3D, pos: Vector3, dimensions: Vector3, color: String, luminous := false) -> MeshInstance3D:
	var shape := BoxMesh.new()
	shape.size = dimensions
	return mesh(parent, shape, pos, color, luminous)

static func barrel(parent: Node3D, pos: Vector3, bottom: float, top: float, height: float, color: String, sides := 8, luminous := false) -> MeshInstance3D:
	var shape := CylinderMesh.new()
	shape.bottom_radius = bottom
	shape.top_radius = top
	shape.height = height
	shape.radial_segments = sides
	shape.rings = 0
	return mesh(parent, shape, pos, color, luminous)
