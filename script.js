/** 
 * Função que transforma um elemento em um componente de menu mobile.
 * Recebe o container do menu como parâmetro para permitir reutilização.
 */
function criarMenu(menu) {

  /** Seleciona elementos internos do componente */
  const botao = menu.querySelector('.menu__botao');
  const lista = menu.querySelector('.menu__lista');

  /** 
   * Alterna o estado do menu (aberto/fechado)
   * Atualiza atributos de acessibilidade dinamicamente
   */
  function toggleMenu(event) {
    menu.classList.toggle('active');

    const ativo = menu.classList.contains('active');
    botao.setAttribute('aria-expanded', ativo);

    if (ativo) {
      botao.setAttribute('aria-label', 'Fechar Menu');
    } else {
      botao.setAttribute('aria-label', 'Abrir Menu');
    }
  };

  /**
   * Fecha o menu ao pressionar a tecla ESC
   * Melhora a navegação via teclado (acessibilidade)
   */
  function fecharComEsc(event) {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      menu.classList.remove('active');
      botao.setAttribute('aria-expanded', 'false');
      botao.setAttribute('aria-label', 'Abrir Menu');
      botao.focus();
    };
  };

  /** Evento principal de clique */
  botao.addEventListener('click', toggleMenu);

  /** Evento global para capturar ESC */
  document.addEventListener('keydown', fecharComEsc);
}

/** 
 * Inicializa todos os menus da página
 * Permite múltiplas instâncias do componente
 */
const menus = document.querySelectorAll('[data-menu]');

menus.forEach((menu) => {
criarMenu(menu);
});