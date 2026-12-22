const config = {
  async redirects() {
    return [
      { source: "/presenca", destination: "/presentes", permanent: false },
    ];
  },
};
export default config;
