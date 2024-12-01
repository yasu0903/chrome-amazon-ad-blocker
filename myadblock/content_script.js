
$(function() {
    // amazon
    if(location.host == 'www.amazon.co.jp') {
  
      let selector_array = [
        '.AdHolder',
        '[data-feature-name="heroQuickPromo"]',
        '[cel_widget_id="MultiBrandCreativeDesktopCombined"]',
        '[data-component-type="s-ads-metrics"]',
        '[data-feature-name="sims-themis-sponsored-products-2"]',
        '#ape_Detail_ad-endcap-1_Glance_placement',
        '#cr-ADPlaceholder',
        '#ape_Detail_dp-ads-center-promo_Desktop_placement',
        '#amsDetailRight_feature_div',
        '#px-profile_feature_div',
        '.acswidget'
      ];
  
      let selector_parents_array = [
        ['.s-widget-sponsored-label-text','.s-result-item'],
        ['.puis-sponsored-label-text','.s-result-item'],
        ['[data-form-header-text="フィードバックを残す"]','.s-result-item'],
        ['[aria-label="スポンサー広告にフィードバックを残す"]','#similarities_feature_div'],
        ['[aria-label="スポンサー広告にフィードバックを残す"]','#discovery-and-inspiration_feature_div'],
        ['[aria-label="スポンサー広告にフィードバックを残す"]','.apb-default-slot'],
        ['[aria-label="スポンサー広告にフィードバックを残す"]','#percolate-ui-ilm_div'],
        ['.sp_detail_sponsored_label','#similarities_feature_div'],
        ['.sp_desktop_sponsored_label','#sp_detail_thematic-cfv'],
        ['.sp_desktop_sponsored_label','#similarities_feature_div'],
        ['.s-ad-feedback-link','.s-widget-container']
      ];
  
      // 監視ターゲットの取得
      let target = $('body')[0];
      if(target) {
        // オブザーバーの作成
        let observer = new MutationObserver(records => {
  
         // DOM検索
          for (let i = 0; i < selector_array.length; i++) {
            // 非表示
            none($(selector_array[i]));
          }
          for (let i = 0; i < selector_parents_array.length; i++) {
            // 非表示
            none($(selector_parents_array[i][0]).parents(selector_parents_array[i][1]));
          }
        });
  
        // 監視の開始
        observer.observe(target, {
          characterData: true,
          attributes: true,
          childList: true,
          subtree: true
        });
      }
  
      function none($selector) {
        //$selector.css('background-color', 'lightpink'); // これを有効して↓をコメントアウトするとピンク表示になる
        $selector.css('display', 'none');
      }
    }
  });
  