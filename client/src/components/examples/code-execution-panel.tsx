import { CodeExecutionPanel } from '../code-execution-panel';

export default function CodeExecutionPanelExample() {
  const sampleCode = `function calculateSafetyScore(hazards) {
  const weights = {
    electrical: 0.4,
    chemical: 0.3,
    physical: 0.3
  };
  
  return hazards.reduce((score, h) => {
    return score + (h.severity * weights[h.type]);
  }, 0);
}

console.log('Tool ready for execution');`;

  return (
    <div className="p-6 max-w-4xl">
      <CodeExecutionPanel
        defaultCode={sampleCode}
        language="javascript"
      />
    </div>
  );
}
