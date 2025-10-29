import { IgrActionStrip, IgrColumn, IgrGrid, IgrGridEditDoneEventArgs, IgrGridEditingActions, IgrGridPinningActions, IgrPaginator, IgrRowDataEventArgs } from 'igniteui-react-grids';
import { IgrButton, IgrDialog, IgrInput, IgrSelect, IgrSelectItem, IgrSnackbar } from 'igniteui-react';
import { useRef, useState } from 'react';
import { CustomerDto } from '../models/NorthwindSwagger/customer-dto';
import { deleteCustomerDto, postCustomerDto, putCustomerDto } from '../services/northwind-swagger';
import { formDataToObject } from '../utils/form-utils';
import { useGetCustomerDtoPagedResultDto } from '../hooks/northwind-swagger-hooks';
import 'igniteui-react-grids/grids/combined.js';
import styles from './customers1.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function Customers1() {
  const classes = createClassTransformer(styles);
  const newcustomerform = useRef<HTMLFormElement>(null);
  const newCustomerDialog = useRef<IgrDialog>(null);
  const snackbarsuccess = useRef<IgrSnackbar>(null);
  const snackbarerror = useRef<IgrSnackbar>(null);
  const [grid_Page_Index1, setGrid_Page_Index1] = useState<number>(0);
  const [grid_Page_Size1, setGrid_Page_Size1] = useState<number>(20);
  const [_selectedCustomer2, setSelectedCustomer2] = useState<CustomerDto | undefined>();
  const [value, setValue] = useState<string | undefined>();
  const [value1, setValue1] = useState<string>('1');
  const { northwindSwaggerCustomerDtoPagedResultDto: grid_Data_Request1 } = useGetCustomerDtoPagedResultDto(grid_Page_Index1 ?? 0, grid_Page_Size1 ?? 0);

  async function rowDeletedGrid(e: IgrRowDataEventArgs) {
    await deleteCustomerDto((e.detail.rowData as CustomerDto)?.customerId ?? '');
  }
  async function rowEditDoneGrid(e: IgrGridEditDoneEventArgs) {
    if (!e.detail.isAddRow) {
      await putCustomerDto((e.detail.rowData as CustomerDto)?.customerId ?? '', e.detail.rowData as CustomerDto);
    }
  }
  async function rowAddedGrid(e: IgrRowDataEventArgs) {
    await postCustomerDto(e.detail.rowData as CustomerDto);
  }
  async function submitCustomerDto(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const target = newcustomerform.current;
    const value = formDataToObject<CustomerDto>(target as HTMLFormElement);
    const data = await postCustomerDto(value);
    if (data != null) {
      setGrid_Page_Index1(parseFloat('0'));
      newcustomerform.current?.reset();
      newCustomerDialog.current?.toggle();
      snackbarsuccess.current?.toggle();
    } else {
      snackbarerror.current?.toggle();
    }
  }
  function clickButton() {
    newcustomerform.current?.reset();
    newCustomerDialog.current?.toggle();
  }

  return (
    <>
      <div className={classes("row-layout customers-1-container")}>
        <div className={classes("column-layout page-container")}>
          <div className={classes("column-layout page-header")}>
            <div className={classes("row-layout header")}>
              <div className={classes("row-layout page-title")}>
                <span className={classes("material-icons icon")}>
                  <span>people_outline</span>
                </span>
                <h5 className={classes("h5")}>
                  <span>Customers</span>
                </h5>
              </div>
              <div className={classes("row-layout buttons")}>
                <IgrButton type="button" onClick={() => newCustomerDialog?.current?.toggle()} className={classes("button")}>
                  <span className={classes("material-icons")}>
                    <span>add</span>
                  </span>
                  <span>New Customer</span>
                </IgrButton>
                <IgrButton variant="outlined" disabled={true} type="button" className={classes("button")}>
                  <span className={classes("material-icons")}>
                    <span>search</span>
                  </span>
                  <span>Discover companies</span>
                </IgrButton>
                <IgrButton variant="outlined" disabled={true} type="button" className={classes("button")}>
                  <span className={classes("material-icons")}>
                    <span>import_export</span>
                  </span>
                  <span>Import</span>
                </IgrButton>
              </div>
            </div>
          </div>
          <div className={classes("column-layout group")}>
            <div className={classes("row-layout filters-and-sorting")}>
              <div className={classes("row-layout group_1")}>
                <IgrInput type="search" value={value ?? ""} placeholder="Search" outlined={true} onChange={(e) => setValue(e.detail)} className={classes("user-input")}>
                  <span slot="prefix">
                    <span className={classes("material-icons icon_1")}>
                      <span>search</span>
                    </span>
                  </span>
                </IgrInput>
              </div>
              <IgrSelect outlined={false} value={value1} onChange={(e) => setValue1(e.detail.value)} className={classes("user-input")}>
                <IgrSelectItem value="1" key="1a5a06e7-a76d-4e64-8626-57b8e1b827cd">
                  <span>Recently updated</span>
                </IgrSelectItem>
                <IgrSelectItem value="2" key="5a9ad50d-7026-4987-8bf5-89f401925856">
                  <span>Name</span>
                </IgrSelectItem>
              </IgrSelect>
            </div>
            <IgrGrid data={grid_Data_Request1?.items} primaryKey="customerId" rowSelection="single" hideRowSelectors={true} rowEditable={true} pagingMode="remote" allowFiltering={true} filterMode="excelStyleFilter" onRowDeleted={rowDeletedGrid} onRowEditDone={rowEditDoneGrid} onRowAdded={rowAddedGrid} onRowSelectionChanging={(e) => setSelectedCustomer2(e.detail.newSelection[0])} className={classes("ig-typography ig-scrollbar grid")}>
              <IgrPaginator perPage={grid_Page_Size1} totalRecords={grid_Data_Request1?.totalRecordsCount ?? 0} page={grid_Page_Index1} onPageChange={(e) => setGrid_Page_Index1(e.detail)} onPerPageChange={(e) => setGrid_Page_Size1(e.detail)}></IgrPaginator>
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
          </div>
        </div>
        <IgrDialog keepOpenOnEscape={true} hideDefaultAction={true} ref={newCustomerDialog}>
          <h5 slot="title">
            <span>New Customer</span>
          </h5>
          <form onSubmit={submitCustomerDto} ref={newcustomerform} className={classes("column-layout new_customer_form")}>
            <div className={classes("column-layout form_fields")}>
              <IgrInput label="Company name" required={true} outlined={false} minLength={0} maxLength={50} name="companyName">
                <p slot="value-missing">This field is required</p>
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 50 character(s) long</p>
              </IgrInput>
              <IgrInput label="Contact name" outlined={false} minLength={0} maxLength={50} name="contactName">
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 50 character(s) long</p>
              </IgrInput>
              <IgrInput label="Contact title" outlined={false} minLength={0} maxLength={50} name="contactTitle">
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 50 character(s) long</p>
              </IgrInput>
              <IgrInput label="Street" outlined={false} minLength={0} maxLength={100} name="address.street">
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 100 character(s) long</p>
              </IgrInput>
              <IgrInput label="City" outlined={false} minLength={0} maxLength={50} name="address.city">
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 50 character(s) long</p>
              </IgrInput>
              <div className={classes("row-layout group_2")}>
                <IgrInput label="Region" outlined={false} minLength={0} maxLength={50} name="address.region" className={classes("input")}>
                  <p slot="too-short">Entry should be at least 0 character(s) long</p>
                  <p slot="too-long">Entry should be no more than 50 character(s) long</p>
                </IgrInput>
                <IgrInput label="Postal code" outlined={false} minLength={0} maxLength={20} name="address.postalCode" className={classes("input")}>
                  <p slot="too-short">Entry should be at least 0 character(s) long</p>
                  <p slot="too-long">Entry should be no more than 20 character(s) long</p>
                </IgrInput>
              </div>
              <IgrInput label="Country" outlined={false} minLength={0} maxLength={50} name="address.country" className={classes("input_1")}>
                <p slot="too-short">Entry should be at least 0 character(s) long</p>
                <p slot="too-long">Entry should be no more than 50 character(s) long</p>
              </IgrInput>
              <IgrInput label="Phone" outlined={false} pattern="^\+?[0-9][0-9\-]{1,14}$" name="address.phone">
                <p slot="pattern-mismatch">Entry does not match the required pattern</p>
              </IgrInput>
            </div>
            <IgrSnackbar actionText="OK" onAction={() => snackbarsuccess?.current?.toggle()} ref={snackbarsuccess}>
              <span>Your new submission was saved successfully!</span>
            </IgrSnackbar>
            <IgrSnackbar actionText="OK" onAction={() => snackbarerror?.current?.toggle()} ref={snackbarerror}>
              <span>Uh-oh! Something went wrong.</span>
            </IgrSnackbar>
            <div className={classes("row-layout group_3")}>
              <IgrButton variant="flat" type="reset" className={classes("button_1")}>
                <span>Reset</span>
              </IgrButton>
              <div className={classes("row-layout group_4")}>
                <IgrButton variant="outlined" type="button" onClick={clickButton} className={classes("button_1")}>
                  <span>Cancel</span>
                </IgrButton>
                <IgrButton type="submit" className={classes("button_1")}>
                  <span>Add</span>
                </IgrButton>
              </div>
            </div>
          </form>
        </IgrDialog>
        <div className={classes("column-layout group_5")}></div>
      </div>
    </>
  );
}
