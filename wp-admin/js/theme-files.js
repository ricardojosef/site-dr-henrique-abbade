// Arquivos do tema próprio do site (feito em código) exibidos em Aparência > Editor de arquivo de tema.
// header.php e footer.php são comparados com estas versões para descobrir o código colado pelo usuário.

export const THEME = { slug: "drhenriqueabbade", name: "Dr Henrique Abbade", version: "1.0.0", autor: "Decker Digital" };

export const THEME_FILES = [
  { file: "style.css", label: "Folha de estilo", mode: "css" },
  { file: "functions.php", label: "Funções do tema", mode: "php" },
  { file: "footer.php", label: "Rodapé do tema", mode: "php" },
  { file: "header.php", label: "Cabeçalho do tema", mode: "php" },
  { file: "front-page.php", label: "Modelo da página inicial", mode: "php" },
  { file: "index.php", label: "Modelo principal do índice", mode: "php" },
  { file: "page.php", label: "Modelo de página única", mode: "php" },
  { file: "404.php", label: "Modelo 404", mode: "php" }
];

export const PRISTINE = {
  "style.css": `/*
Theme Name: Dr Henrique Abbade
Theme URI: https://drhenriqueabbade.com.br/
Author: Decker Digital
Author URI: https://deckerdigital.com.br/
Description: Tema exclusivo do site do Dr. Henrique Gardim Abbade, ortopedista especialista em cirurgia do joelho em Florianópolis. Desenvolvido em código (HTML, CSS e JavaScript), sem construtor de páginas.
Version: 1.0.0
Requires at least: 6.4
Tested up to: 7.0
Requires PHP: 8.0
License: Proprietária
Text Domain: drhenriqueabbade
*/
`,
  "functions.php": `<?php
/**
 * Funções e definições do tema Dr Henrique Abbade
 *
 * @package DrHenriqueAbbade
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'DHA_VERSION', '1.0.0' );

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', [ 'search-form', 'gallery', 'caption', 'script', 'style' ] );
	register_nav_menus( [ 'principal' => 'Menu principal' ] );
} );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'dha-fontes', 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap', [], null );
	wp_enqueue_style( 'dha-site', get_template_directory_uri() . '/assets/css/site.css', [], DHA_VERSION );
	wp_enqueue_script( 'gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', [], '3.12.5', true );
	wp_enqueue_script( 'gsap-scrolltrigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', [ 'gsap' ], '3.12.5', true );
	wp_enqueue_script( 'dha-site', get_template_directory_uri() . '/assets/js/site.js', [ 'gsap-scrolltrigger' ], DHA_VERSION, true );
} );

// Remove itens desnecessários do <head>
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
`,
  "footer.php": `<?php
/**
 * Rodapé do tema: fecha o conteúdo, imprime os scripts e encerra o documento.
 *
 * @package DrHenriqueAbbade
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
	</main>

	<?php get_template_part( 'template-parts/rodape' ); ?>

<?php wp_footer(); ?>

</body>
</html>
`,
  "header.php": `<?php
/**
 * Cabeçalho do tema: abre o documento, imprime o <head> e o topo do site.
 *
 * @package DrHenriqueAbbade
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="theme-color" content="#042C63">
	<link rel="icon" type="image/png" href="<?php echo esc_url( get_template_directory_uri() ); ?>/assets/img/favicon.png">
	<link rel="apple-touch-icon" href="<?php echo esc_url( get_template_directory_uri() ); ?>/assets/img/logo-monograma.png">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>

<?php wp_body_open(); ?>

	<?php get_template_part( 'template-parts/cabecalho' ); ?>

	<main id="conteudo">
`,
  "front-page.php": `<?php
/**
 * Página inicial do site.
 *
 * @package DrHenriqueAbbade
 */

get_header();

get_template_part( 'template-parts/hero' );
get_template_part( 'template-parts/beneficios' );
get_template_part( 'template-parts/sobre' );
get_template_part( 'template-parts/quadros' );
get_template_part( 'template-parts/para-quem' );
get_template_part( 'template-parts/depoimentos' );
get_template_part( 'template-parts/agendamento' );

get_footer();
`,
  "index.php": `<?php
/**
 * Modelo de fallback.
 *
 * @package DrHenriqueAbbade
 */

get_header();

if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		the_title( '<h1 class="titulo">', '</h1>' );
		the_content();
	}
}

get_footer();
`,
  "page.php": `<?php
/**
 * Modelo de página única.
 *
 * @package DrHenriqueAbbade
 */

get_header();

while ( have_posts() ) {
	the_post();
	?>
	<section class="secao">
		<div class="container">
			<?php the_title( '<h1 class="titulo">', '</h1>' ); ?>
			<?php the_content(); ?>
		</div>
	</section>
	<?php
}

get_footer();
`,
  "404.php": `<?php
/**
 * Página não encontrada.
 *
 * @package DrHenriqueAbbade
 */

get_header();
?>
	<section class="secao">
		<div class="container">
			<h1 class="titulo">Página não encontrada</h1>
			<p><a class="btn" href="<?php echo esc_url( home_url( '/' ) ); ?>">Voltar para o início</a></p>
		</div>
	</section>
<?php
get_footer();
`
};

/**
 * Extrai o código que o usuário colou em header.php / footer.php.
 * Linhas que não existem no arquivo original são consideradas código inserido.
 * header.php: antes de </head> vai para o <head>; depois, para o início do <body>.
 * footer.php: tudo vai para antes do </body>.
 */
export function extrairCodigoDoTema(arquivos) {
  const out = { head: "", bodyOpen: "", footer: "" };
  const diff = (nome) => {
    const atual = arquivos && arquivos[nome];
    if (typeof atual !== "string" || !PRISTINE[nome]) return [];
    const a = PRISTINE[nome].split("\n").map((l) => l.trim());
    const linhas = atual.split("\n");
    const b = linhas.map((l) => l.trim());
    // Maior subsequência comum: o que não casa com o original foi inserido pelo usuário
    const n = a.length, m = b.length;
    const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
      }
    }
    const blocos = [];
    let i = 0, j = 0, passouHead = false;
    while (j < m) {
      if (i < n && a[i] === b[j]) {
        if (nome === "header.php" && /<\/head>/i.test(a[i])) passouHead = true;
        i++; j++;
      } else if (i < n && t[i + 1][j] >= t[i][j + 1]) {
        i++; // linha original removida: ignora
      } else {
        if (b[j] !== "") {
          const regiao = nome === "footer.php" ? "footer" : passouHead ? "bodyOpen" : "head";
          blocos.push({ regiao, linha: linhas[j] });
        }
        j++;
      }
    }
    return blocos;
  };
  [...diff("header.php"), ...diff("footer.php")].forEach(({ regiao, linha }) => {
    out[regiao] += linha + "\n";
  });
  return out;
}
