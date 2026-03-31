define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class PageVbEnterChain extends ActionChain {

    /**
     * @param {Object} context
     */
    async run(context) {
      const { $page, $flow, $application, $constants, $variables } = context;


      await Actions.fireNotificationEvent(context, {
        summary: 'Selected ID is ',
        message: JSON.stringify($variables.selectedObj),
        type: 'confirmation',
        displayMode: 'persist',
      });

      // if ($variables.selectedObj.name || $variables.selectedObj.designation || $variables.selectedObj.E_type){
      // }else{
      //   await Actions.fireNotificationEvent(context, {
      //     summary: 'There is no Selected Record',
      //     type: 'error',
      //     displayMode: 'transient',
      //   });
        
      // }
    }
  }



  return PageVbEnterChain;
});
