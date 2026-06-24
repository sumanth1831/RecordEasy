import { ParsedSection } from "./sectionParser";

export const recordBuilderService = {
  buildNotebookMarkdown(sections: ParsedSection[]): string {
    return sections
      .map(sec => {
        if (sec.type === "program" || sec.type === "code") {
          return `# ${sec.title}\n\`\`\`python\n${sec.content}\n\`\`\``;
        }
        return `# ${sec.title}\n${sec.content}`;
      })
      .join("\n\n");
  }
};
