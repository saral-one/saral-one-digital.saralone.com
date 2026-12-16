"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface MetallicButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  baseColor?: string;
  hoverColor?: string;
  sheenColor?: string;
  bandCount?: number;
  idleSpeed?: number;
  hoverSpeed?: number;
  clickSpeed?: number;
  ariaLabel?: string;
}

const VERTEX_SHADER_SRC = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_hover;
uniform float u_click;
uniform vec3 u_baseColor;
uniform vec3 u_sheenColor;
uniform float u_bands;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Subtle vertical metallic brush & diagonal sheen bands
  float diag = (uv.x * 0.72 + uv.y * 0.28);
  float phase = diag * u_bands - u_time * 0.45;
  float band = pow(max(0.0, sin(phase * 3.14159265)), 6.0);

  // Pointer-reactive specular highlight
  vec2 pointerP = vec2(u_pointer.x * aspect, u_pointer.y);
  float dist = length(p - pointerP);
  float pointerGlow = exp(-dist * 3.2) * (0.28 + 0.35 * u_hover);

  // Click ripple flash
  float clickWave = exp(-abs(dist - u_click * 1.4) * 8.0) * (1.0 - clamp(u_click, 0.0, 1.0)) * 0.45;

  // Base metallic gradient
  float verticalShade = 0.88 + 0.16 * (1.0 - uv.y);
  vec3 col = u_baseColor * verticalShade;

  float sheenAmount = band * (0.14 + 0.12 * u_hover) + pointerGlow + clickWave;
  col = mix(col, u_sheenColor, clamp(sheenAmount, 0.0, 0.55));

  // Subtle top bevel highlight
  float topEdge = smoothstep(0.92, 1.0, uv.y) * 0.14;
  col = mix(col, u_sheenColor, topEdge);

  outColor = vec4(col, 1.0);
}`;

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0.039, 0.122, 0.302]; // #0A1F4D
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function MetallicButton({
  children,
  href,
  external = false,
  onClick,
  className = "",
  baseColor = "#0A1F4D",
  hoverColor = "#102C68",
  sheenColor = "#FFFFFF",
  bandCount = 4,
  idleSpeed = 0.6,
  hoverSpeed = 1,
  clickSpeed = 2.4,
  ariaLabel,
}: MetallicButtonProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  const hoverTargetRef = useRef(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const clickImpulseRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      return;
    }

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) {
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const ptrLoc = gl.getUniformLocation(program, "u_pointer");
    const hoverLoc = gl.getUniformLocation(program, "u_hover");
    const clickLoc = gl.getUniformLocation(program, "u_click");
    const baseLoc = gl.getUniformLocation(program, "u_baseColor");
    const sheenLoc = gl.getUniformLocation(program, "u_sheenColor");
    const bandsLoc = gl.getUniformLocation(program, "u_bands");

    const baseRgb = hexToRgbNorm(baseColor);
    const hoverRgb = hexToRgbNorm(hoverColor);
    const sheenRgb = hexToRgbNorm(sheenColor);

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    syncSize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncSize)
        : null;
    resizeObserver?.observe(container);

    let rafId = 0;
    let inView = false;
    let lastTs = performance.now();
    let simTime = 0;
    let hoverVal = 0;
    let clickVal = 1;

    const readyFrame = requestAnimationFrame(() => setWebglReady(true));

    const render = (now: number) => {
      if (!inView) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      hoverVal += (hoverTargetRef.current - hoverVal) * Math.min(1, dt * 8);

      if (clickImpulseRef.current > 0) {
        clickVal = 0;
        clickImpulseRef.current = 0;
      }
      clickVal = Math.min(1, clickVal + dt * clickSpeed);

      const speed =
        idleSpeed + (hoverSpeed - idleSpeed) * hoverVal + (1 - clickVal) * clickSpeed;
      simTime += dt * speed;

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const mixBase: [number, number, number] = [
        baseRgb[0] + (hoverRgb[0] - baseRgb[0]) * hoverVal,
        baseRgb[1] + (hoverRgb[1] - baseRgb[1]) * hoverVal,
        baseRgb[2] + (hoverRgb[2] - baseRgb[2]) * hoverVal,
      ];

      gl.uniform1f(timeLoc, simTime);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(ptrLoc, pointerRef.current.x, pointerRef.current.y);
      gl.uniform1f(hoverLoc, hoverVal);
      gl.uniform1f(clickLoc, clickVal);
      gl.uniform3f(baseLoc, mixBase[0], mixBase[1], mixBase[2]);
      gl.uniform3f(sheenLoc, sheenRgb[0], sheenRgb[1], sheenRgb[2]);
      gl.uniform1f(bandsLoc, bandCount);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
          if (inView && rafId === 0) {
            lastTs = performance.now();
            rafId = requestAnimationFrame(render);
          }
        }
      },
      { rootMargin: "50px" }
    );
    observer.observe(container);

    return () => {
      cancelAnimationFrame(readyFrame);
      if (rafId !== 0) cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver?.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [baseColor, hoverColor, sheenColor, bandCount, idleSpeed, hoverSpeed, clickSpeed]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(rect.width, 1),
      y: 1 - (e.clientY - rect.top) / Math.max(rect.height, 1),
    };
  };

  const sharedClasses = `relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#102C68]/40 bg-[#0A1F4D] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#102C68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1F4D] sm:text-base ${className}`;

  const innerContent = (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        ref={(el) => {
          containerRef.current = el;
        }}
        aria-label={ariaLabel}
        onPointerEnter={() => {
          hoverTargetRef.current = 1;
        }}
        onPointerLeave={() => {
          hoverTargetRef.current = 0;
        }}
        onPointerMove={handlePointerMove}
        onClick={() => {
          clickImpulseRef.current = 1;
          onClick?.();
        }}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        ref={(el) => {
          containerRef.current = el;
        }}
        aria-label={ariaLabel}
        onPointerEnter={() => {
          hoverTargetRef.current = 1;
        }}
        onPointerLeave={() => {
          hoverTargetRef.current = 0;
        }}
        onPointerMove={handlePointerMove}
        onClick={() => {
          clickImpulseRef.current = 1;
          onClick?.();
        }}
        className={sharedClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      ref={(el) => {
        containerRef.current = el;
      }}
      aria-label={ariaLabel}
      onPointerEnter={() => {
        hoverTargetRef.current = 1;
      }}
      onPointerLeave={() => {
        hoverTargetRef.current = 0;
      }}
      onPointerMove={handlePointerMove}
      onClick={() => {
        clickImpulseRef.current = 1;
        onClick?.();
      }}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
