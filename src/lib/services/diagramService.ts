export interface DiagramTemplate {
  type: string;
  name: string;
  code: string;
}

const TEMPLATES: Record<string, DiagramTemplate> = {
  flowchart: {
    type: "flowchart",
    name: "Flowchart",
    code: `graph TD
    A[Start] --> B{Is Authentication Valid?}
    B -- Yes --> C[Redirect Dashboard]
    B -- No --> D[Show Login Error]
    C --> E[End]
    D --> E`
  },
  erd: {
    type: "erd",
    name: "ER Diagram",
    code: `erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER }|..|{ DELIVERY-ADDRESS : uses`
  },
  dfd: {
    type: "dfd",
    name: "Data Flow Diagram",
    code: `graph LR
    User((User)) -- Enter Credentials --> Login[Process 1.0: Authenticate]
    Login -- Query Hash --> DB[(Credentials DB)]
    DB -- Match Result --> Login
    Login -- Valid Session --> User`
  },
  network: {
    type: "network",
    name: "Network Diagram",
    code: `graph TD
    Internet((Internet)) --- FW[Firewall]
    FW --- Switch[Core Switch]
    Switch --- Server1[App Server 1]
    Switch --- Server2[App Server 2]
    Switch --- DB[(Database Cluster)]`
  },
  block: {
    type: "block",
    name: "Block Diagram",
    code: `graph LR
    Input[Input Sensor Data] --> Processing[DSP Filtering Module]
    Processing --> Conversion[ADC converter]
    Conversion --> Output[Actuator Controller]`
  },
  uml: {
    type: "uml",
    name: "UML Class Diagram",
    code: `classDiagram
    class Animal {
        +String name
        +int age
        +isMammal() bool
    }
    class Duck {
        +String beakColor
        +swim()
    }
    Animal <|-- Duck`
  }
};

export const diagramService = {
  async generateDiagram(type: string, prompt: string): Promise<string> {
    await new Promise(r => setTimeout(r, 800));
    const match = TEMPLATES[type.toLowerCase()];
    if (match) {
      return match.code;
    }
    return TEMPLATES.flowchart.code;
  },

  getTemplates(): DiagramTemplate[] {
    return Object.values(TEMPLATES);
  }
};
