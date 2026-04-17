/** 
 * Inicializa um componente de menu mobile.
 * Recebe o elemento como parâmetro para permitir reutilização.
 */
const criarMenu = (menu) => {

  /** Seleciona elementos internos do componente */
  const botao = menu.querySelector('.menu__botao');

  /**
   * Alterna o estado do menu (aberto/fechado)
   * Atualiza atributos de acessibilidade dinamicamente
   */
  const toggleMenu = () => {

    menu.classList.toggle('active');

    const ativo = menu.classList.contains('active');

    botao.setAttribute('aria-expanded', ativo);

    /** Define o rótulo dinamicamente usando operador ternário */
    botao.setAttribute(
      'aria-label',
      ativo ? 'Fechar Menu' : 'Abrir Menu'
    );
  };

  /**
   * Fecha o menu ao pressionar ESC
   * Mantém navegação acessível via teclado
   */
  const fecharComEsc = (event) => {

    const isEsc = event.key === 'Escape';
    const ativo = menu.classList.contains('active');

    if (isEsc && ativo) {
      menu.classList.remove('active');

      botao.setAttribute('aria-expanded', false);

      /** Uso de valor direto pois já sabemos o estado */
      botao.setAttribute('aria-label', 'Abrir Menu');

      botao.focus();
    }
  };

  /** Evento principal */
  botao.addEventListener('click', toggleMenu);

  /** Evento global para ESC */
  document.addEventListener('keydown', fecharComEsc);
};

/** 
 * Inicializa todos os componentes encontrados na página
 */
document.querySelectorAll('[data-menu]').forEach((menu) => criarMenu(menu));