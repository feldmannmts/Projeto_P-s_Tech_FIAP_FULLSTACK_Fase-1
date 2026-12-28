import type { ReactElement } from 'react';
import { Input } from '../../components/Input/Input';
import { PageLayout } from '../../components/PageLayout/PageLayout';
import { Select } from '../../components/Select/Select';
import { Textarea } from '../../components/Textarea/Textarea';
import { RISK_CLASSES } from '../../constants/products';
import {
  FieldsGrid,
  Form,
  HeaderActions,
  HeaderButton,
} from './RegistroDeProduto.styles';

// Página de registro de novos produtos com classe de risco e campo de descrição.
export function RegistroDeProduto(): ReactElement {
  return (
    <PageLayout
      title="Registro de Produto"
      headerExtra={
        <HeaderActions>
          <HeaderButton type="submit" form="registro-produto-form">
            Registrar
          </HeaderButton>
          <HeaderButton
            type="reset"
            form="registro-produto-form"
            variant="danger"
          >
            Cancelar
          </HeaderButton>
        </HeaderActions>
      }
    >
      <Form id="registro-produto-form">
        <FieldsGrid>
          <Input id="onuCode" type="text" label="Código ONU:" />

          <Input id="name" type="text" label="Nome:" />

          <Select id="riskClass" label="Classe de Risco:" defaultValue="">
            <option value="" disabled>
              Selecione...
            </option>
            {RISK_CLASSES.map((riskClass) => (
              <option key={riskClass} value={riskClass}>
                {riskClass}
              </option>
            ))}
          </Select>

          <Input id="compatibility" type="text" label="Compatibilidade:" />

          <Input
            id="updateDescription"
            type="text"
            label="Descrição da Atualização"
          />
        </FieldsGrid>

        <Textarea id="description" label="Descrição:" rows={5} />
      </Form>
    </PageLayout>
  );
}
