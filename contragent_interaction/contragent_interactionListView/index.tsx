import { FC, useEffect } from 'react';
import {
  Container,
} from '@mui/material';
import PageGrid from 'components/PageGrid';
import { observer } from "mobx-react"
import store from "./store"
import { useTranslation } from 'react-i18next';
import { GridColDef } from '@mui/x-data-grid';
import PopupGrid from 'components/PopupGrid';
import Contragent_interactionPopupForm from './../contragent_interactionAddEditView/popupForm'
import styled from 'styled-components';
import contragent_store from '../contragent_interaction2AddEditView/store';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

type contragent_interactionListViewProps = {
  idMain: number;
  idTask?: number;
};


const Contragent_interactionListView: FC<contragent_interactionListViewProps> = observer((props) => {
  const { t } = useTranslation();
  const translate = t;
  const navigate = useNavigate();

  useEffect(() => {
    contragent_store.customParrent = `user/Application_task/addedit?id=${props.idTask}`

    if (store.idMain !== props.idMain) {
      store.idMain = props.idMain
    }
    store.loadcontragent_interactions()
    return () => store.clearStore()
  }, [props.idMain])

  useEffect(() => {
    contragent_store.customParrent = `user/Application_task/addedit?id=${props.idTask}`
  }, [props.idTask])


  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: translate("label:contragent_interactionListView.name"),
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_name"> {param.row.name} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_name">{param.colDef.headerName}</div>)
    },
    {
      field: 'status',
      headerName: "Статус",
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_status"> {param.row.status} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_status">{param.colDef.headerName}</div>)
    },
    {
      field: 'contragent_id',
      headerName: translate("label:contragent_interactionListView.contragent_id"),
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_contragent_id"> {param.row.contragent_name} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_contragent_id">{param.colDef.headerName}</div>)
    },
    {
      field: 'description',
      headerName: translate("label:contragent_interactionListView.description"),
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_description"> {param.row.description} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_description">{param.colDef.headerName}</div>)
    },
    {
      field: 'deadline',
      headerName: translate("Крайний срок"),
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_deadline"> {param.row.deadline ? dayjs(param.row.deadline)?.format('YYYY-MM-DD') : ""} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_deadline">{param.colDef.headerName}</div>)
    },
    {
      field: 'priority',
      headerName: translate("Приоритет"),
      flex: 1,
      renderCell: (param) => (<div data-testid="table_contragent_interaction_column_progress"> {param.row.priority} </div>),
      renderHeader: (param) => (<div data-testid="table_contragent_interaction_header_progress">{param.colDef.headerName}</div>)
    },
  ];

  let type1: string = 'form';
  let component = null;
  switch (type1) {
    case 'form':
      component = <PageGrid
        title={translate("label:contragent_interactionListView.entityTitle")}
        onDeleteClicked={(id: number) => store.deletecontragent_interaction(id)}
        addButtonClick={() => { store.onEditClicked(0) }}
        columns={columns}
        data={store.data}
        hideDeleteButton={true}
        tableName="contragent_interaction" />
      break
    case 'popup':
      component = <PopupGrid
        title={translate("label:contragent_interactionListView.entityTitle")}
        onDeleteClicked={(id: number) => store.deletecontragent_interaction(id)}
        onEditClicked={(id: number) => store.onEditClicked(id)}
        columns={columns}
        data={store.data}
        tableName="contragent_interaction" />
      break
  }


  return (
    <Container maxWidth='xl' sx={{ mt: 4 }}>
      {component}

      <Contragent_interactionPopupForm
        openPanel={store.openPanel}
        id={store.currentId}
        application_id={props.idMain}
        onBtnCancelClick={() => store.closePanel()}
        onSaveClick={(id) => {
          store.closePanel()
          navigate("/user/contragent_interaction/addedit?id="+id)
          // store.loadcontragent_interactions()
        }}
      />

    </Container>
  );
})



export default Contragent_interactionListView
