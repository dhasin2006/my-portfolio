/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

export default function BackgroundShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId: number;
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

    if (!gl) {
      console.warn("WebGL not supported in this browser");
      return;
    }

    // Vertex Shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader
    const fsSource = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      void main() {
          vec2 uv = v_texCoord;
          vec2 mouse = u_mouse / u_resolution;
          
          // Deep space-like background (Obsidian Nebula Scheme)
          vec3 color1 = vec3(0.02, 0.04, 0.09); // Deep Midnight Navy
          vec3 color2 = vec3(0.12, 0.05, 0.18); // Nebula Purple
          
          // Dynamic fluid nebulous flow
          float noise = sin(uv.x * 2.5 + u_time * 0.3) * cos(uv.y * 2.5 - u_time * 0.2);
          noise += 0.5 * sin(uv.x * 5.0 - u_time * 0.5) * cos(uv.y * 4.0 + u_time * 0.3);
          noise += 0.25 * sin(uv.x * 9.0 + u_time * 0.8) * cos(uv.y * 8.0 - u_time * 0.6);
          
          vec3 finalColor = mix(color1, color2, noise * 0.5 + 0.5);
          
          // Glowing interactive cursor influence (Cyan Electric Glow)
          float dist = distance(uv, mouse);
          float glow = smoothstep(0.35, 0.0, dist);
          finalColor += vec3(0.0, 0.55, 0.8) * glow * 0.35; // Neon Cyan Energy Glow
          
          // Second subtle purple under-glow for depth
          float pGlow = smoothstep(0.5, 0.1, distance(uv, vec2(0.5, 0.5) + 0.1 * vec2(sin(u_time * 0.5), cos(u_time * 0.3))));
          finalColor += vec3(0.4, 0.0, 0.5) * pGlow * 0.15;
          
          // Precise high-end star-like particles
          float stars = pow(fract(sin(dot(uv * u_resolution, vec2(12.9898, 78.233))) * 43758.5453), 22.0);
          finalColor += stars * 0.12;

          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        console.error("Shader compilation error:", glCtx.getShaderInfoLog(shader));
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("WebGL Program Linking Error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Buffer setups
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionAttributeLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

    const uTimeLocation = gl.getUniformLocation(program, "u_time");
    const uResolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const uMouseLocation = gl.getUniformLocation(program, "u_mouse");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const handleMouseMove = (e: MouseMoveEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = 1.0 - (e.clientY - rect.top) / rect.height;
        mouseX = nx * canvas.width;
        mouseY = ny * canvas.height;
      }
    };

    window.addEventListener("mousemove", handleMouseMove as unknown as EventListener);

    const resizeObserver = new ResizeObserver(() => {
      if (!canvas) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    });

    resizeObserver.observe(document.body);

    // Initial resize triggering
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);

    const render = (time: number) => {
      gl.clearColor(0.0, 0.0, 0.0, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);

      if (uTimeLocation) gl.uniform1f(uTimeLocation, time * 0.001);
      if (uResolutionLocation) gl.uniform2f(uResolutionLocation, canvas.width, canvas.height);
      if (uMouseLocation) gl.uniform2f(uMouseLocation, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Cleanups
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove as unknown as EventListener);
      resizeObserver.disconnect();
      if (gl) {
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteBuffer(positionBuffer);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full opacity-65 pointer-events-none z-0">
      <canvas ref={canvasRef} className="block w-full h-full" id="canvas-bg-shader" />
    </div>
  );
}

// Temporary MouseMoveEvent interface helper inside components
interface MouseMoveEvent {
  clientX: number;
  clientY: number;
}
