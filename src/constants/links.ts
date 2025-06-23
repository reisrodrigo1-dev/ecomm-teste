const socialLinks = {
  instagram: "https://instagram.com/meucursooficial",
  twitter: "https://twitter.com/meucursooficial",
  facebook: "https://www.facebook.com/meucursooficial",
  youtube: "https://www.youtube.com/@MeuCursooficial",
} as const;

const meuCursoLinks = {
  blog: "https://blog.meucurso.com.br",
  account: "https://aluno.meucurso.com.br/Account/MyAccount",
  content: "https://conteudo.meucurso.com.br",
} as const;

const blogFetchUrl = `${meuCursoLinks.blog}/wp-json/wp/v2/posts`;

export { socialLinks, meuCursoLinks, blogFetchUrl };
