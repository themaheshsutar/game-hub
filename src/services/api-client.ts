import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "933f039bdd6542bb96e7800b2596c31a",
  },
});
