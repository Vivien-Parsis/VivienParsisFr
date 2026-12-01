import React, { useEffect, useRef } from "react";
import GithubIcon from "../assets/images/linktree_github-142-svgrepo-com.svg?react";
import LinkedinIcon from "../assets/images/linktree_linkedin-svgrepo-com.svg?react";
import TrainIcon from "../assets/images/train-svgrepo-com.svg?react";
import ProjectIcon from "../assets/images/project-svgrepo-com.svg?react";
import styles from "../assets/css/homePage.module.css";
import { Link } from "react-router";
import { Tooltip } from "antd";

const PARTICLE_COUNT = 50;

const createParticle = (width, height) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: 0.7 + Math.random() * 1.1,
  speedX: (Math.random() - 0.5) * 0.12,
  speedY: 0.05 + Math.random() * 0.05,
  alpha: 0.18 + Math.random() * 0.35
});

const HomePage = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let particles = [];
    const motionQuery = globalThis.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const initCanvas = () => {
      canvas.width = globalThis.innerWidth;
      canvas.height = globalThis.innerHeight;
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(canvas.width, canvas.height)
      );
    };

    const updateParticle = (p) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.y > canvas.height + 10) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) {
        p.x = canvas.width + 10;
      } else if (p.x > canvas.width + 10) {
        p.x = -10;
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        if (!motionQuery.matches) {
          updateParticle(p);
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "#ffffff";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!motionQuery.matches) {
        animationFrameId = requestAnimationFrame(drawParticles);
      }
    };

    initCanvas();
    drawParticles();
    globalThis.addEventListener("resize", initCanvas);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      globalThis.removeEventListener("resize", initCanvas);
    };
  }, []);

  return (
    <section className={styles.section1}>
      <canvas ref={canvasRef} className={styles.bgCanvas} />
      <div>
        <h1>Vivien PARSIS</h1>
        <h3>Développeur web</h3>
        <span>
          <Tooltip title="Github">
            <Link to="https://github.com/Vivien-Parsis" target="_blank">
              <GithubIcon alt="icon linktree" />
            </Link>
          </Tooltip>
          <Tooltip title="Linkedin">
            <Link
              to="https://www.linkedin.com/in/vivien-parsis-9618361b2/"
              target="_blank"
            >
              <LinkedinIcon alt="linkedin icon" />
            </Link>
          </Tooltip>
          <Tooltip title="Train">
            <Link to="/train">
              <TrainIcon alt="train icon" />
            </Link>
          </Tooltip>
          <Tooltip title="Projet">
            <Link to="/projet">
              <ProjectIcon alt="project icon" />
            </Link>
          </Tooltip>
        </span>
      </div>
    </section>
  );
};

export default HomePage;
