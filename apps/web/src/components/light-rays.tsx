import { cn } from "@portfolio/ui/lib/utils";
import { useEffect, useRef } from "react";

/** Seconds of watched motion before the rays hold still: under the five WCAG 2.2.2 allows. */
const settleAfter = 4.5;

/**
 * Soft rays of light falling from the top of its parent, in the theme's primary color. The shader
 * is Spell UI's Light Rays, ported from three.js to plain WebGL so the page doesn't ship a 3D
 * library for one quad. It sits behind the content and takes no pointer events. It drifts for a
 * few seconds once the hero is in view, then holds a still frame (WCAG 2.2.2); it holds one from
 * the start when the visitor prefers reduced motion, and stops drawing while off screen.
 */
export function LightRays({ className }: { className?: string }) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const gl = canvas?.getContext("webgl", {
			alpha: true,
			premultipliedAlpha: true,
			antialias: false,
		});
		if (!canvas || !gl) return;

		const program = linkProgram(gl);
		if (!program) return;
		gl.useProgram(program);

		// One triangle that covers the whole canvas.
		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 3, -1, -1, 3]),
			gl.STATIC_DRAW,
		);
		const position = gl.getAttribLocation(program, "a_position");
		gl.enableVertexAttribArray(position);
		gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

		const uniform = (name: string) => gl.getUniformLocation(program, name);
		const u = {
			time: uniform("u_time"),
			resolution: uniform("u_resolution"),
			rayPos1: uniform("u_rayPos1"),
			rayPos2: uniform("u_rayPos2"),
			color: uniform("u_color"),
		};
		// Spell UI's defaults: intensity 13, rays 32, reach 16, mapped the way it maps them.
		gl.uniform1f(uniform("u_intensity"), 0.065);
		gl.uniform1f(uniform("u_rays"), 0.096);
		gl.uniform1f(uniform("u_reach"), 0.08);

		let time = Math.random() * 10000;
		const draw = () => {
			gl.uniform1f(u.time, time);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const setColor = () => {
			const primary = getComputedStyle(document.documentElement)
				.getPropertyValue("--primary")
				.trim();
			gl.uniform3fv(u.color, cssColorToRgb(primary));
			draw();
		};
		setColor();
		// The theme toggle swaps a class on <html>, which changes --primary.
		const themeWatch = new MutationObserver(setColor);
		themeWatch.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});

		// The canvas draws at CSS pixel size, as the original does: the rays are soft, so a 1x buffer
		// looks the same and costs a fraction of the fill.
		const resize = () => {
			const width = canvas.clientWidth;
			const height = canvas.clientHeight;
			if (!width || !height) return;
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
			gl.uniform2f(u.resolution, width, height);
			gl.uniform2f(u.rayPos1, 0.5 * width, -0.4 * height);
			gl.uniform2f(u.rayPos2, 0.52 * width, -0.5 * height);
			draw();
		};
		resize();
		const sizeWatch = new ResizeObserver(resize);
		sizeWatch.observe(canvas);

		const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
		let onScreen = true;
		let frame = 0;
		let last = 0;
		// Moving content that starts by itself and runs past five seconds needs a way to pause it
		// (WCAG 2.2.2). The rays drift for a few seconds of watched time, then hold the frame they
		// reached, as they do for visitors who prefer reduced motion. Behind the opening splash no
		// one can see them, so the clock waits for it to lift; a hidden tab can't spend it either.
		let watched = 0;
		let settled = false;
		const tick = (now: number) => {
			const gap = (now - last) / 1000;
			last = now;
			if (document.documentElement.dataset.splash !== "on") {
				// The shader's clock takes small steps so a stalled frame doesn't make the rays jump. The
				// limit counts real time, so a slow device still stops within five seconds; a gap from a
				// hidden tab counts for at most one.
				time += Math.min(gap, 0.1);
				watched += Math.min(gap, 1);
				draw();
				if (watched >= settleAfter) {
					settled = true;
					stop();
					return;
				}
			}
			frame = requestAnimationFrame(tick);
		};
		const start = () => {
			if (frame || !onScreen || settled || reducedMotion.matches) return;
			last = performance.now();
			frame = requestAnimationFrame(tick);
		};
		const stop = () => {
			cancelAnimationFrame(frame);
			frame = 0;
		};
		const onMotionChange = () => (reducedMotion.matches ? stop() : start());
		reducedMotion.addEventListener("change", onMotionChange);
		const viewWatch = new IntersectionObserver(([entry]) => {
			onScreen = entry.isIntersecting;
			onScreen ? start() : stop();
		});
		viewWatch.observe(canvas);
		start();

		return () => {
			stop();
			themeWatch.disconnect();
			sizeWatch.disconnect();
			viewWatch.disconnect();
			reducedMotion.removeEventListener("change", onMotionChange);
			gl.deleteBuffer(buffer);
			gl.deleteProgram(program);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className={cn(
				// Low strength keeps the rays an atmosphere behind the text rather than a feature beside it.
				"pointer-events-none absolute inset-0 -z-10 size-full opacity-30",
				className,
			)}
		/>
	);
}

/**
 * Any CSS color (hex, oklch, ...) as 0-1 sRGB. The browser does the conversion: paint one pixel in
 * the color and read it back.
 */
function cssColorToRgb(color: string): [number, number, number] {
	const ctx = document.createElement("canvas").getContext("2d", {
		willReadFrequently: true,
	});
	if (!ctx) return [0.38, 0.36, 1];
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, 1, 1);
	const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
	return [r / 255, g / 255, b / 255];
}

function linkProgram(gl: WebGLRenderingContext) {
	const compile = (type: number, source: string) => {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		return shader;
	};
	const vertex = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
	const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
	const program = gl.createProgram();
	if (!vertex || !fragment || !program) return null;
	gl.attachShader(program, vertex);
	gl.attachShader(program, fragment);
	gl.linkProgram(program);
	gl.deleteShader(vertex);
	gl.deleteShader(fragment);
	return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Spell UI's fragment shader, with its two ray colors collapsed into one.
const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color;
uniform float u_intensity;
uniform float u_rays;
uniform float u_reach;
uniform vec2 u_rayPos1;
uniform vec2 u_rayPos2;

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - raySource;
  float cosAngle = dot(normalize(sourceToCoord), rayRefDirection);
  float diagonal = length(u_resolution);
  return clamp(
      (0.45 + 0.15 * sin(cosAngle * seedA + u_time * speed)) +
      (0.3 + 0.2 * cos(-cosAngle * seedB + u_time * speed)),
      u_reach, 1.0) *
    clamp((diagonal - length(sourceToCoord)) / diagonal, u_reach, 1.0);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
  float speed = u_rays * 10.0;

  float strength1 = rayStrength(u_rayPos1, normalize(vec2(1.0, -0.116)), coord, 36.2214 * speed, 21.11349 * speed, 1.5 * speed);
  float strength2 = rayStrength(u_rayPos2, normalize(vec2(1.0, 0.241)), coord, 22.39910 * speed, 18.0234 * speed, 1.1 * speed);

  float brightness = u_reach - (coord.y / u_resolution.y);
  float attenuation = clamp(brightness + (0.5 + u_intensity), 0.0, 1.0);

  float alpha1 = strength1 * attenuation;
  float alpha2 = strength2 * attenuation;
  float alpha = alpha1 + alpha2 * (1.0 - alpha1);

  // Overlapping rays add up, so the color can run brighter than the coverage.
  gl_FragColor = vec4(u_color * (alpha1 + alpha2), alpha);
}
`;
