"use client"

import { useCallback, type ComponentPropsWithoutRef } from "react"
import { join_classes } from "@/components/utils"

type LaunchLogoProps = ComponentPropsWithoutRef<"div"> & {
    size?: number
}

type LineGeometry = {
    x: number
    y: number
    length: number
    angle: number
    thickness: number
    delay: string
}

type MiterEdgeGeometry = {
    x: number
    y: number
    width: number
    height: number
    angle: number
    points: string
    delay: string
}

const VIEWBOX_SIZE = 192
const OUTER_STROKE_WIDTH = 1.9

function create_line_geometry(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    thickness: number,
    delay: string
): LineGeometry {
    const dx = x2 - x1
    const dy = y2 - y1
    return {
        x: x1,
        y: y1,
        length: Math.hypot(dx, dy),
        angle: (Math.atan2(dy, dx) * 180) / Math.PI,
        thickness,
        delay
    }
}

const INCOMING_BEAM = create_line_geometry(0, 116.8, 67.5, 101.8, 3.2, "0.28s")

const REFRACTED_RAYS: readonly LineGeometry[] = [
    create_line_geometry(110.5, 75.6, 192, 44.5, 1.2, "0.70s"),
    create_line_geometry(114.3, 82.4, 192, 63.5, 1.2, "0.66s"),
    create_line_geometry(118.7, 90.2, 192, 82.5, 1.2, "0.62s"),
    create_line_geometry(123.0, 98.0, 192, 99.5, 1.2, "0.58s"),
    create_line_geometry(127.6, 106.3, 192, 115.5, 1.2, "0.62s"),
    create_line_geometry(132.8, 115.6, 192, 131.5, 1.2, "0.66s"),
    create_line_geometry(138.2, 125.4, 192, 147.5, 1.2, "0.70s")
]

const OUTER_PRISM_EDGES: readonly MiterEdgeGeometry[] = [
    {
        x: 96.0,
        y: 43.51,
        width: 109.17,
        height: OUTER_STROKE_WIDTH,
        angle: 61.498,
        points: `0,0 109.17,0 105.98,${OUTER_STROKE_WIDTH} 3.5,${OUTER_STROKE_WIDTH}`,
        delay: "0.04s"
    },
    {
        x: 148.1,
        y: 139.45,
        width: 104.19,
        height: OUTER_STROKE_WIDTH,
        angle: 180,
        points: `0,0 104.19,0 101,${OUTER_STROKE_WIDTH} 3.19,${OUTER_STROKE_WIDTH}`,
        delay: "0.24s"
    },
    {
        x: 43.9,
        y: 139.45,
        width: 109.17,
        height: OUTER_STROKE_WIDTH,
        angle: -61.498,
        points: `0,0 109.17,0 105.67,${OUTER_STROKE_WIDTH} 3.19,${OUTER_STROKE_WIDTH}`,
        delay: "0.44s"
    }
]

const PRISM_BEVEL_CREASES = [
    { x1: 96, y1: 45.5, x2: 96, y2: 58 },
    { x1: 45.5, y1: 138.5, x2: 55.6, y2: 132.5 },
    { x1: 146.5, y1: 138.5, x2: 136.4, y2: 132.5 }
] as const

const LAUNCH_ANIMATION_STYLES = `
    .prisme-outer-edge {
        transform-origin: 0 50%;
        transform: scaleX(0);
        opacity: 0;
        will-change: transform, opacity;
        animation: prisme_grow_edge 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .prisme-inner-frame {
        transform-origin: 50% 56%;
        transform: scale(0.92);
        opacity: 0;
        will-change: transform, opacity;
        animation: prisme_inner_bloom 0.56s cubic-bezier(0.16, 1, 0.3, 1) 0.18s forwards;
    }
    .prisme-creases {
        opacity: 0;
        will-change: opacity;
        animation: prisme_fade_in 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.35s forwards;
    }
    .prisme-facets {
        transform-origin: 50% 56%;
        transform: scale(0.94);
        opacity: 0;
        will-change: transform, opacity;
        animation: prisme_facet_bloom 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.50s forwards;
    }
    .prisme-dispersion {
        opacity: 0;
        will-change: opacity;
        animation: prisme_fade_in 0.45s cubic-bezier(0.16, 1, 0.3, 1) 0.56s forwards;
    }
    .prisme-beam-in {
        transform-origin: 0 50%;
        transform: scaleX(0);
        opacity: 0;
        will-change: transform, opacity;
        animation: prisme_grow_beam 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.28s forwards;
    }
    .prisme-ray-out {
        transform-origin: 0 50%;
        transform: scaleX(0);
        opacity: 0;
        will-change: transform, opacity;
        animation: prisme_grow_ray 0.62s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes prisme_grow_edge {
        0% {
            transform: scaleX(0);
            opacity: 0;
        }
        20% {
            opacity: 1;
        }
        100% {
            transform: scaleX(1);
            opacity: 1;
        }
    }
    @keyframes prisme_inner_bloom {
        0% {
            transform: scale(0.92);
            opacity: 0;
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
    @keyframes prisme_grow_beam {
        0% {
            transform: scaleX(0);
            opacity: 0;
        }
        15% {
            opacity: 1;
        }
        100% {
            transform: scaleX(1);
            opacity: 1;
        }
    }
    @keyframes prisme_grow_ray {
        0% {
            transform: scaleX(0);
            opacity: 0;
        }
        16% {
            opacity: 0.95;
        }
        100% {
            transform: scaleX(1);
            opacity: 0.92;
        }
    }
    @keyframes prisme_facet_bloom {
        0% {
            transform: scale(0.94);
            opacity: 0;
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
    @keyframes prisme_fade_in {
        0% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }
`

function LaunchLogo({ size = 192, className = "", style, ...props }: LaunchLogoProps) {
    const scale = size / VIEWBOX_SIZE

    return (
        <div
            className={join_classes("prisme-launch-logo relative overflow-hidden", className)}
            style={{ width: size, height: size, ...style }}
            {...props}
        >
            <style>{LAUNCH_ANIMATION_STYLES}</style>

            {/* Incoming Light Beam (GPU transform + opacity) */}
            <div
                className="pointer-events-none absolute"
                style={{
                    left: INCOMING_BEAM.x * scale,
                    top: (INCOMING_BEAM.y - INCOMING_BEAM.thickness / 2) * scale,
                    width: INCOMING_BEAM.length * scale,
                    height: INCOMING_BEAM.thickness * scale,
                    transformOrigin: "0 50%",
                    transform: `rotate(${INCOMING_BEAM.angle}deg)`
                }}
            >
                <div
                    className="prisme-beam-in h-full w-full"
                    style={{
                        background: "linear-gradient(to right, transparent 0%, currentColor 26%, currentColor 100%)"
                    }}
                />
            </div>

            {/* 7 Refracted Outgoing Rays (GPU transform + opacity) */}
            {REFRACTED_RAYS.map((ray, index) => (
                <div
                    key={index}
                    className="pointer-events-none absolute"
                    style={{
                        left: ray.x * scale,
                        top: (ray.y - ray.thickness / 2) * scale,
                        width: ray.length * scale,
                        height: ray.thickness * scale,
                        transformOrigin: "0 50%",
                        transform: `rotate(${ray.angle}deg)`
                    }}
                >
                    <div
                        className="prisme-ray-out h-full w-full"
                        style={{
                            animationDelay: ray.delay,
                            background: "linear-gradient(to right, currentColor 0%, currentColor 65%, transparent 100%)"
                        }}
                    />
                </div>
            ))}

            {/* Static Opaque Prism Backdrop (cleanly clips beam/ray junctions without SVG mask) */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 192 192"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0"
            >
                <polygon points="96,45.5 146.5,138.5 45.5,138.5" className="fill-white dark:fill-black" />
            </svg>

            {/* Prism Sculpted Bevel Facets (GPU transform + opacity) */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 192 192"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="prisme-facets pointer-events-none absolute inset-0"
            >
                <polygon points="96,45.5 45.5,138.5 55.6,132.5 96,58" fill="currentColor" fillOpacity="0.14" />
                <polygon points="96,45.5 146.5,138.5 136.4,132.5 96,58" fill="currentColor" fillOpacity="0.09" />
                <polygon
                    points="45.5,138.5 146.5,138.5 136.4,132.5 55.6,132.5"
                    fill="currentColor"
                    fillOpacity="0.18"
                />
                <polygon points="96,58 55.6,132.5 136.4,132.5" fill="currentColor" fillOpacity="0.04" />
            </svg>

            {/* Subtle Internal Refraction Wedge (GPU opacity) */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 192 192"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="prisme-dispersion pointer-events-none absolute inset-0"
            >
                <polygon points="71.6,102.9 109.2,82.5 131.1,122.7" fill="currentColor" fillOpacity="0.06" />
            </svg>

            {/* Bevel Corner Creases (GPU opacity) */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 192 192"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="prisme-creases pointer-events-none absolute inset-0"
            >
                {PRISM_BEVEL_CREASES.map((crease, index) => (
                    <line
                        key={index}
                        x1={crease.x1}
                        y1={crease.y1}
                        x2={crease.x2}
                        y2={crease.y2}
                        stroke="currentColor"
                        strokeOpacity="0.32"
                        strokeWidth="0.9"
                        strokeLinecap="round"
                    />
                ))}
            </svg>

            {/* Inner Recessed Prism Triangle Stroke (GPU transform + opacity) */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 192 192"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="prisme-inner-frame pointer-events-none absolute inset-0"
            >
                <path
                    d="M 96 58 L 136.4 132.5 L 55.6 132.5 Z"
                    stroke="currentColor"
                    strokeOpacity="0.38"
                    strokeWidth="1"
                    strokeLinejoin="miter"
                    strokeMiterlimit="6"
                    fill="none"
                />
            </svg>

            {/* Outer Prism Triangle 3 Mitered Edges (GPU transform + opacity) */}
            {OUTER_PRISM_EDGES.map((edge, index) => (
                <div
                    key={index}
                    className="pointer-events-none absolute"
                    style={{
                        left: edge.x * scale,
                        top: edge.y * scale,
                        width: edge.width * scale,
                        height: edge.height * scale,
                        transformOrigin: "0 0",
                        transform: `rotate(${edge.angle}deg)`
                    }}
                >
                    <svg
                        width={edge.width * scale}
                        height={edge.height * scale}
                        viewBox={`0 0 ${edge.width} ${edge.height}`}
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="prisme-outer-edge block overflow-visible"
                        style={{ animationDelay: edge.delay }}
                    >
                        <polygon points={edge.points} fill="currentColor" />
                    </svg>
                </div>
            ))}
        </div>
    )
}

export type LaunchAnimationProps = {
    className?: string
    on_finish?: () => void
}

function LaunchAnimation({ className, on_finish }: LaunchAnimationProps) {
    const attach_launch_timer = useCallback(
        (node: HTMLDivElement | null) => {
            if (!node) return
            const finish_timer = setTimeout(() => {
                on_finish?.()
            }, 1550)

            return () => {
                clearTimeout(finish_timer)
            }
        },
        [on_finish]
    )

    return (
        <div
            ref={attach_launch_timer}
            className={join_classes(
                "fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-black text-black dark:text-white overflow-hidden transition-opacity duration-300 ease-out cursor-default",
                className
            )}
        >
            <LaunchLogo size={192} className="shrink-0 text-black dark:text-white" />
        </div>
    )
}

export { LaunchAnimation }
