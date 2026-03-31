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

  class TableFirstSelectedRowChangeChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.rowKey 
     * @param {any} params.rowData 
     */
    async run(context, { rowKey, rowData }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      const toItem2 = await Actions.navigateToFlow(context, {
        target: 'parent',
        flow: 'item-2',
        page: 'item-2-start',
        params: {
          selectedObj: rowData,
        },
      });
    }
  }

  return TableFirstSelectedRowChangeChain;
});
