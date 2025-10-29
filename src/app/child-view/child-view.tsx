import { IgrActionStrip, IgrColumn, IgrGrid, IgrGridEditDoneEventArgs, IgrGridEditingActions, IgrGridPinningActions } from 'igniteui-react-grids';
import { IgrSnackbar } from 'igniteui-react';
import { useRef } from 'react';
import { CustomerDto } from '../models/NorthwindSwagger/customer-dto';
import { putCustomerDto } from '../services/northwind-swagger';
import { useGetCustomerDtoList } from '../hooks/northwind-swagger-hooks';
import 'igniteui-react-grids/grids/combined.js';
import styles from './child-view.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function ChildView() {
  const classes = createClassTransformer(styles);
  const successSnackbar = useRef<IgrSnackbar>(null);
  const { northwindSwaggerCustomerDto } = useGetCustomerDtoList();

  async function rowEditDoneGrid(e: IgrGridEditDoneEventArgs) {
    let data;
    if (!e.detail.isAddRow) {
      data = await putCustomerDto((e.detail.rowData as CustomerDto)?.customerId ?? '', e.detail.rowData as CustomerDto);
    }
    if (data != null) {
      successSnackbar.current?.toggle();
    }
  }

  return (
    <>
      <div className={classes("row-layout child-view-container")}>
        <IgrGrid data={northwindSwaggerCustomerDto} primaryKey="customerId" rowEditable={true} allowFiltering={true} filterMode="excelStyleFilter" onRowEditDone={rowEditDoneGrid} className={classes("ig-typography ig-scrollbar grid")}>
          <IgrColumn field="customerId" dataType="string" header="customerId" editable={false} sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="companyName" dataType="string" header="companyName" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="contactName" dataType="string" header="contactName" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="contactTitle" dataType="string" header="contactTitle" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.street" dataType="string" header="address street" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.city" dataType="string" header="address city" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.region" dataType="string" header="address region" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.postalCode" dataType="string" header="address postalCode" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.country" dataType="string" header="address country" sortable={true} selectable={false}></IgrColumn>
          <IgrColumn field="address.phone" dataType="string" header="address phone" sortable={true} selectable={false}></IgrColumn>
          <IgrActionStrip>
            <IgrGridPinningActions></IgrGridPinningActions>
            <IgrGridEditingActions addRow={true}></IgrGridEditingActions>
          </IgrActionStrip>
        </IgrGrid>
        <IgrSnackbar actionText="Action" onAction={() => successSnackbar?.current?.toggle()} ref={successSnackbar} className={classes("success-snackbar")}>
          <span>Customer information was updated!</span>
        </IgrSnackbar>
      </div>
    </>
  );
}
