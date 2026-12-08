import apiService from "./axios";

export const curdService = {
  // Create Note
  createNote: async (payload) => {
    try {
      const response = await apiService.post("/notes", payload);
      return response;
    } catch (error) {
      console.error("Create Note error:", error.response?.data || error.message);
      throw error;
    }
  },

  // Gets Card Detail
  getCardDetail: async () => {
    try {
      const response = await apiService.get("/carddetails");
      return response;
    } catch (error) {
      console.error(
        "Get Card Detail error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // Get Recently Created Note
  getRecentlyCreatedNote: async () => {
    try {
      const response = await apiService.get("/recently-created-note");
      return response;
    } catch (error) {
      console.error(
        "Get Recently Created Note error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // Update Note
  updateNote: async (noteId, title, description) => {
    try {
      const response = await apiService.put(`/notes/${noteId}`, {
        title,
        description,
      });
      return response;
    } catch (error) {
      console.error(
        "Update Note error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // Delete Note
  deleteNote: async (noteId) => {
    try {
      const res = await apiService.delete(`/notes/${noteId}`);
      return res;
    } catch (error) {
      console.error(
        "Delete Note error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },


  // Gets Note Content
  getNoteContent: async (noteId) => {
    try {
      const res = await apiService.get(`/notes/${noteId}`);
      return res;
    } catch (error) {
      console.error(
        "Get Notes Content error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

  // Update Note Content
  updateNoteContent: async (noteId, content) => {
    try {
      const res = await apiService.post(`/notes/${noteId}`, { content });
      return res;
    } catch (error) {
      console.error(
        "Update Note Content error throw",
        error.response?.data || error.message,
      );
      throw error; // Component error handle throw
    }
  },

};
