shader_type spatial;
render_mode cull_disabled;

varying vec3 world_pos;
uniform int surface_type = 0;

float hash(vec2 p) {
	return fract(sin(dot(p, vec2(127.1,311.7))) * 4375.5453);
}
float noise2(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f*f*(3.0-2.0*f);
	return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
}
void vertex() {
	world_pos = (MODEL_MATRIX * vec4(VERTEX,1.0)).xyz;
}
void fragment() {
	vec2 uv = world_pos.xz + vec2(0.43,0.72)*world_pos.y;
	float pattern = noise2(uv*3.5)*0.075 + step(0.64,noise2(uv*8.0))*0.033;
	vec3 base = COLOR.rgb;
	if (surface_type == 1) {
		float flow = noise2(uv*vec2(0.76,4.2)+vec2(TIME*0.20,TIME*0.42));
		base = mix(base,vec3(0.27,0.60,0.63),smoothstep(0.71,0.83,flow)*0.55);
	} else if (surface_type == 2) {
		float streak = noise2(vec2(world_pos.x*17.0,world_pos.y*1.3+TIME*2.0));
		base = mix(base,vec3(0.83,0.95,0.95),smoothstep(0.61,0.8,streak)*0.7);
	}
	if (base.g > base.r && base.r > base.b*1.6) {
		base *= vec3(0.78,0.89,0.87);
	}
	if (surface_type == 1) { base *= vec3(0.69,0.77,0.87); }
	base *= 0.90 + pattern;
	ALBEDO = OUTPUT_IS_SRGB ? pow(base,vec3(1.0/2.2)) : base;
	ROUGHNESS = 0.96;
	SPECULAR = 0.09;
}
