// The HTML stays usable when scripts are unavailable.
$(function () {
  const $menu = $('.menu');
  const $nav = $('#navigation');
  const small = window.matchMedia('(max-width: 1150px)');

  function setMenu(open) {
    $menu.prop('hidden', !small.matches)
      .attr('aria-expanded', String(open))
      .text(open ? 'Close' : 'Menu');
    $nav.prop('hidden', small.matches && !open);
  }

  setMenu(false);
  small.addEventListener('change', function () { setMenu(false); });
  $menu.on('click', function () {
    setMenu($(this).attr('aria-expanded') !== 'true');
  });
  $nav.on('click', 'a', function () { setMenu(false); });
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && $menu.attr('aria-expanded') === 'true') {
      setMenu(false);
      $menu.trigger('focus');
    }
  });

  const $notes = $('.technical').prop('hidden', true);
  $('.note-toggle').prop('hidden', false).on('click', function () {
    const expand = $(this).attr('aria-expanded') !== 'true';
    $notes.prop('hidden', !expand);
    $(this).attr('aria-expanded', String(expand))
      .text(expand ? 'Hide technical details' : 'Show technical details');
  });

  if (navigator.clipboard && navigator.clipboard.writeText) {
    $('#copy').prop('hidden', false).on('click', async function () {
      try {
        await navigator.clipboard.writeText($('.mail').text());
        $('#status').text('Email copied.');
      } catch {
        $('#status').text('Select the email address above and copy it manually.');
      }
    });
  }
});
