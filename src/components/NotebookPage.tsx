"use client";

import React from "react";

export interface NotebookPageProps {
  pageType: "ruled" | "plain" | "graph";
  hasLeftMargin: boolean;
  hasRightMargin: boolean;
  penColor: "blue" | "black";
  writingSpacing: "compact" | "medium" | "wide";
  writingStyle: string; // font class e.g. 'font-handwriting-architects'
  zoom: number; // e.g. 0.5, 1.0, 1.5
  pageNumber: number;
}

export function NotebookPage({
  pageType,
  hasLeftMargin = true,
  hasRightMargin = true,
  penColor = "blue",
  writingSpacing = "medium",
  writingStyle = "font-handwriting-architects",
  zoom = 1.0,
  pageNumber = 1,
}: NotebookPageProps) {
  // Map parameters to CSS styles/classes
  const getLineHeightClass = () => {
    switch (writingSpacing) {
      case "compact":
        return "line-[1.6rem] leading-[1.6rem] text-base";
      case "wide":
        return "line-[2.4rem] leading-[2.4rem] text-lg";
      case "medium":
      default:
        return "line-[2.0rem] leading-[2.0rem] text-base";
    }
  };

  const getInkColorClass = () => {
    return penColor === "blue" ? "text-blue-700" : "text-slate-900";
  };

  // Content rendering based on Page Number (to simulate different pages)
  const renderPageContent = () => {
    if (pageNumber === 1) {
      return (
        <div className="space-y-6">
          {/* Header/Title */}
          <div className="border-b border-dashed border-blue-200/50 pb-2 mb-6">
            <h1 className="text-2xl font-bold tracking-wide uppercase text-center mb-1">
              Lecture Notes: Neural Networks
            </h1>
            <div className="flex justify-between text-xs opacity-75 px-1">
              <span>Subject: AI & ML</span>
              <span>Date: Oct 24, 2026</span>
            </div>
          </div>

          {/* Paragraph */}
          <p>
            An artificial neural network (ANN) is a computational model inspired by the biological structure of neurons in the brain. They are built from layers of interconnected nodes (neurons) that process inputs and generate output signals through activation functions.
          </p>

          {/* Heading */}
          <h2 className="text-lg font-bold underline mt-4">1. The Biological Neuron Model</h2>
          
          <p>
            Biological neurons receive electro-chemical signals through dendrites, process them in the soma, and transmit the result through the axon when a threshold is met.
          </p>

          <p>
            Similarly, in an artificial neuron model:
            <br />
            &bull; Inputs are multiplied by weights (w_i).
            <br />
            &bull; The weighted inputs are summed together.
            <br />
            &bull; A bias (b) is added to shift the function.
            <br />
            &bull; The sum passes through an activation function like Sigmoid or ReLU.
          </p>
        </div>
      );
    } else if (pageNumber === 2) {
      return (
        <div className="space-y-6">
          {/* Header */}
          <div className="border-b border-dashed border-blue-200/50 pb-2 mb-6">
            <h1 className="text-2xl font-bold tracking-wide uppercase text-center mb-1">
              Backpropagation Algorithm
            </h1>
            <div className="flex justify-between text-xs opacity-75 px-1">
              <span>Topic: Gradient Descent</span>
              <span>Page: 02</span>
            </div>
          </div>

          <h2 className="text-lg font-bold underline">2. Backpropagation Implementation</h2>
          <p>
            Here is the python implementation for calculating the feedforward output and updating the weights during the backward pass step:
          </p>

          {/* Code Block Simulation (Handwritten Code Block) */}
          <div className="my-4 p-4 border border-slate-300/60 rounded-xl bg-slate-550/5 relative overflow-hidden font-mono text-[13px] leading-relaxed shadow-sm">
            <div className="absolute top-0 right-0 px-2 py-0.5 bg-slate-200/60 text-[10px] uppercase font-bold text-slate-700 rounded-bl-lg">
              Python
            </div>
            <pre className="whitespace-pre overflow-x-auto text-slate-800">
{`# Feedforward & Backpropagation step
def train(x, y, weights, bias, lr=0.01):
    # Activation helper
    def sigmoid(z):
        return 1 / (1 + math.exp(-z))
        
    # Forward Pass
    z = sum([x[i] * weights[i] for i in range(len(x))]) + bias
    activation = sigmoid(z)
    
    # Calculate Mean Squared Error loss gradient
    error = activation - y
    d_loss = error * activation * (1 - activation)
    
    # Update variables
    for i in range(len(weights)):
        weights[i] -= lr * d_loss * x[i]
    bias -= lr * d_loss
    return error`}
            </pre>
          </div>

          <p>
            By iterating this gradient descent step across thousands of training batches, the cost curve slowly reaches its global minimum.
          </p>
        </div>
      );
    } else {
      return (
        <div className="space-y-6">
          {/* Header */}
          <div className="border-b border-dashed border-blue-200/50 pb-2 mb-6">
            <h1 className="text-2xl font-bold tracking-wide uppercase text-center mb-1">
              Lab Observations & Summary
            </h1>
            <div className="flex justify-between text-xs opacity-75 px-1">
              <span>Section: Conclusion</span>
              <span>Page: 03</span>
            </div>
          </div>

          <h2 className="text-lg font-bold underline">3. Experiments & Results</h2>
          <p>
            During lab experiments with learning rates, we made the following observations:
          </p>

          {/* Observations Table simulation in handwriting */}
          <div className="my-4 border border-slate-350/60 rounded-xl overflow-hidden text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 bg-blue-50/20">
                  <th className="p-2 border-r border-slate-300 font-bold">Learning Rate</th>
                  <th className="p-2 border-r border-slate-300 font-bold">Epochs</th>
                  <th className="p-2 font-bold">Final Accuracy</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="p-2 border-r border-slate-200">0.1 (High)</td>
                  <td className="p-2 border-r border-slate-200">150</td>
                  <td className="p-2">84.2% (Oscillates)</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="p-2 border-r border-slate-200">0.01 (Ideal)</td>
                  <td className="p-2 border-r border-slate-200">300</td>
                  <td className="p-2 font-semibold">97.8% (Converges)</td>
                </tr>
                <tr>
                  <td className="p-2 border-r border-slate-250">0.001 (Slow)</td>
                  <td className="p-2 border-r border-slate-250">500</td>
                  <td className="p-2">91.4% (Incomplete)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-lg font-bold underline">Conclusion</h2>
          <p>
            Selecting a suitable learning rate is crucial for training speed and accuracy. In future reports, adaptive learning schedule schemes like Adam will be evaluated to optimize weight gradient updates dynamically.
          </p>
        </div>
      );
    }
  };

  // Determine Background CSS Classes
  const getPaperBgClass = () => {
    switch (pageType) {
      case "graph":
        return "bg-[#fbf9f5] bg-[linear-gradient(rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]";
      case "plain":
        return "bg-[#fbf9f5]";
      case "ruled":
      default:
        // Use custom linear gradient based on the selected spacing/height
        const size = writingSpacing === "compact" ? "1.6rem" : writingSpacing === "wide" ? "2.4rem" : "2.0rem";
        return `bg-[#fbf9f5] bg-[linear-gradient(rgba(37,99,235,0.08)_1px,transparent_1px)] bg-[size:100%_${size}]`;
    }
  };

  return (
    <div className="flex items-center justify-center p-2 overflow-auto w-full h-full">
      <div
        style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
        className="transition-transform duration-300 ease-out"
      >
        <div
          className={`w-[680px] min-h-[880px] p-8 sm:p-12 relative shadow-2xl rounded-sm border border-slate-200/80 text-left select-none overflow-hidden ${getPaperBgClass()} ${writingStyle} ${getInkColorClass()} ${getLineHeightClass()}`}
        >
          {/* Simulated Margins */}
          {hasLeftMargin && (
            <div className="absolute top-0 bottom-0 left-[3rem] w-[1px] bg-red-400/50 h-full pointer-events-none" />
          )}
          {hasRightMargin && (
            <div className="absolute top-0 bottom-0 right-[3rem] w-[1px] bg-red-400/20 h-full pointer-events-none" />
          )}

          {/* Actual text content offset slightly if left margin is active */}
          <div
            className={`${hasLeftMargin ? "pl-6" : ""} ${hasRightMargin ? "pr-6" : ""}`}
            style={{
              lineHeight: writingSpacing === "compact" ? "1.6rem" : writingSpacing === "wide" ? "2.4rem" : "2.0rem",
            }}
          >
            {renderPageContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
