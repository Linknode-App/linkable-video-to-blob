// Linkable implementation for linkable-video-to-blob
export interface InputPorts {
  // Define input ports here
}

export interface OutputPorts {
  // Define output ports here
}

export const linkableConfig = {
  id: 'video-to-blob',
  name: 'video to blob',
  description: 'Linkable for video to blob',
  category: 'utility',
  version: '1.0.0',
  ports: {
    input: {
      // Define input port schemas
    },
    output: {
      // Define output port schemas
    }
  },
  execute: async (input: InputPorts): Promise<OutputPorts> => {
    // Implementation goes here
    throw new Error('Not implemented');
  }
};
