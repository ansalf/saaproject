"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  Code2,
} from "lucide-react";

const services = [
  {
    id: "SYS_NODE.01",
    title: "WEB DEVELOPMENT & CMS",
    color: "text-safety-orange",
    hoverColor: "group-hover:text-safety-orange",
    desc: "Developing responsive, high-performance websites and web applications using modern technologies like React, Laravel, WordPress, and Webflow.",
    tags: [
      "React & Laravel",
      "WordPress & Webflow",
      "PHP & JavaScript",
      "Responsive Layouts",
      "UI/UX Implementation",
    ],
    icon: Code2,
    metrics: {
      mode: "FRONT-END & CMS",
      status: "ACTIVE",
      focus: "Responsive UI & Portals",
    },
  },
  {
    id: "SYS_NODE.02",
    title: "SYSTEM ANALYSIS & DATABASE",
    color: "text-pitch-black",
    hoverColor: "group-hover:text-electric-blue",
    desc: "Translating business requirements into technical architectures. Designing structured databases and mapping system processes for developer handoffs.",
    tags: [
      "MySQL",
      "UML",
      "Flowcharts",
      "ERD",
      "Database Design (DDL/DML)",
    ],
    icon: BarChart3,
    metrics: {
      mode: "ARCHITECTURE & DESIGN",
      status: "ACTIVE",
      focus: "System Documentation",
    },
  },
  {
    id: "SYS_NODE.03",
    title: "IT PROJECT MANAGEMENT",
    color: "text-pitch-black",
    hoverColor: "group-hover:text-electric-blue",
    desc: "Coordinating technical projects, tracking user behavior with analytics tools, managing content, and ensuring robust project documentation.",
    tags: [
      "Project Scheduling",
      "Google Analytics",
      "Client Communication",
      "Requirements Analysis",
    ],
    icon: Brain,
    metrics: {
      mode: "COORDINATION & ANALYTICS",
      status: "ACTIVE",
      focus: "Timely Delivery & Alignment",
    },
  },
  {
    id: "SYS_NODE.01",
    title: "DATA PREPROCESSING & EXPLORATION",
    color: "text-safety-orange",
    hoverColor: "group-hover:text-safety-orange",
    desc: "Structuring and cleaning raw datasets, conducting exploratory analysis, and tracking evaluation metrics using Python.",
    tags: [
      "Python (Pandas & NumPy)",
      "Data Cleaning & Wrangling",
      "Exploratory Data Analysis",
      "Statistical Metrics",
      "Data Visualization",
      "Model Evaluation",
    ],
    icon: BarChart3,
    metrics: {
      mode: "DATA CLEANING & EDA",
      status: "COMPLETED",
      focus: "Wrangling & Statistical EDA",
    },
  },
  {
    id: "SYS_NODE.02",
    title: "APPLIED MACHINE LEARNING & NLP",
    color: "text-pitch-black",
    hoverColor: "group-hover:text-electric-blue",
    desc: "Fine-tuning transformer models and building machine learning pipelines for automated text classification and semantic analysis.",
    tags: [
      "RoBERTa SDG Classifier",
      "PyTorch Pipeline",
      "BERT Fine-Tuning",
      "Python Engineering",
      "Model Optimization",
    ],
    icon: Brain,
    metrics: {
      mode: "NLP & MODELING",
      status: "OPTIMIZING",
      focus: "BERT & RoBERTa Tuning",
    },
  },
  {
    id: "SYS_NODE.03",
    title: "WEB DEVELOPMENT & UI DESIGN",
    color: "text-pitch-black",
    hoverColor: "group-hover:text-electric-blue",
    desc: "Building clean, responsive landing pages and structured Webflow CMS to deliver modern, fast-loading digital presences.",
    tags: [
      "React & Webflow",
      "Responsive Layouts",
      "Custom CSS/JS",
      "Interaction Design",
    ],
    icon: Code2,
    metrics: {
      mode: "FRONTEND & INTERACTION",
      status: "DEPLOYED",
      focus: "Responsive Portfolio Architecture",
    },
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeNode, setActiveNode] = useState(0);

  const activeService = services[activeNode];
  const ActiveIcon = activeService.icon;

  return (
    <section
      ref={ref}
      id="services"
      className="w-full bg-[#FAF9F6] text-[#111111] py-24 lg:py-36 px-6 md:px-12 lg:px-20 border-b border-gray-200"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        className="flex items-center gap-3 mb-16"
      >
        <span className="w-3 h-3 rounded-full bg-[#111111] inline-block" />
        <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-gray-500">
          [02 // TECHNICAL CAPABILITIES]
        </span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Service nodes */}
        <div className="lg:col-span-7 space-y-0">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
              className="group border-b border-gray-300 pb-10 pt-10 first:pt-0 transition-all cursor-pointer"
              onMouseEnter={() => setActiveNode(i)}
            >
              <div className="flex items-baseline justify-between mb-4">
                <h3
                  className={`font-sans font-bold text-[clamp(22px,3vw,38px)] leading-tight uppercase ${activeNode === i ? "text-[#FF4500]" : "text-[#111111]"} transition-colors`}
                >
                  {svc.title}
                </h3>
                <span className="text-[11px] font-mono text-gray-400 uppercase ml-4 shrink-0">
                  {svc.id}
                </span>
              </div>

              <p className="text-[15px] text-gray-600 max-w-2xl mb-6 leading-relaxed font-sans">
                {svc.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-white border border-gray-300 text-[12px] font-mono text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-default rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Technical Capabilities Visualizer Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 lg:sticky lg:top-28 self-start z-10 bg-[#111111] text-white p-8 border border-gray-800 flex flex-col justify-between min-h-[420px] font-mono shadow-2xl"
        >
          {/* Card Top Header */}
          <div className="flex items-center justify-between border-b border-gray-800 pb-4 text-[11px] tracking-widest text-gray-400 uppercase">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF4500] animate-ping" />
              CAPABILITY_NODE
            </span>
            <span>{activeService.id}</span>
          </div>

          {/* Card Middle Graphic Animation */}
          <div className="my-8 flex flex-col items-center justify-center relative py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-20 h-20 rounded-full bg-[#FF4500]/10 border border-[#FF4500] flex items-center justify-center text-[#FF4500]">
                  <ActiveIcon size={36} />
                </div>

                {/* Animated Circular Radar Grid */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Outer Hexagon */}
                  <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 25,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    viewBox="0 0 100 100"
                    className="w-56 h-56 absolute text-gray-800"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  >
                    <polygon points="50 3, 93 25, 93 75, 50 97, 7 75, 7 25" />
                    <polygon points="50 8, 88 28, 88 72, 50 92, 12 72, 12 28" />
                  </motion.svg>

                  {/* Inner Dashed Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 35,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-44 h-44 absolute border border-dashed border-gray-700 rounded-full opacity-60"
                  />

                  {/* Inner Solid Ring */}
                  <div className="w-36 h-36 absolute border border-gray-800 rounded-full opacity-40" />

                  {/* Crosshairs */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <div className="w-48 h-px bg-gray-600" />
                    <div className="h-48 w-px bg-gray-600 absolute" />
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">
                    CAPABILITY FOCUS
                  </div>
                  <div className="text-[14px] font-bold text-white tracking-widest">
                    {activeService.metrics.mode}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Card Bottom Status Metrics */}
          <div className="border-t border-gray-800 pt-4 space-y-2 text-[12px]">
            <div className="flex justify-between items-center text-gray-400">
              <span>PRIMARY SCOPE:</span>
              <span className="text-white font-bold">
                {activeService.metrics.focus}
              </span>
            </div>
            <div className="flex justify-between items-center text-gray-400">
              <span>STATUS:</span>
              <span className="text-[#FF4500] font-bold">
                {activeService.metrics.status}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}