import type { ReactElement } from 'react';
import { Input } from '../../components/Input/Input';
import { PageLayout } from '../../components/PageLayout/PageLayout';
import { Select } from '../../components/Select/Select';
import { INITIAL_PRODUCTS } from '../../constants/products';
import {
  FieldsGrid,
  Form,
  HeaderActions,
  HeaderButton,
  ProductCheckbox,
  ProductsTable,
  ProductsTableBody,
  ProductsTableBox,
  ProductsTableHeader,
} from './RegistroDeCarga.styles';

// Página de registro de novas cargas com formulário e tabela selecionável de produtos ativos.
export function RegistroDeCarga(): ReactElement {
  const activeProducts = INITIAL_PRODUCTS.filter(
    (product) => product.status === 'Ativo'
  );

  return (
    <PageLayout
      title="Registro de Carga"
      headerExtra={
        <HeaderActions>
          <HeaderButton type="submit" form="registro-carga-form">
            Registrar
          </HeaderButton>
          <HeaderButton
            type="reset"
            form="registro-carga-form"
            variant="danger"
          >
            Cancelar
          </HeaderButton>
        </HeaderActions>
      }
    >
      <Form id="registro-carga-form">
        <FieldsGrid>
          <Input id="cargoCode" type="text" label="Código da Carga:" />

          <Input id="quantity" type="number" label="Quantidade:" />

          <Select id="unit" label="Unidade de Medida:" defaultValue="">
            <option value="" disabled>
              Selecione...
            </option>
          </Select>

          <Input id="origin" type="text" label="Origem:" />

          <Input id="destination" type="text" label="Destino:" />

          <Input id="document" type="file" label="Documento:" />
        </FieldsGrid>

        <ProductsTableBox>
          <ProductsTableHeader>
            <span>Tabela de Produtos</span>
            <span>Quantidade: {activeProducts.length}</span>
          </ProductsTableHeader>

          <ProductsTableBody>
            <ProductsTable>
              <thead>
                <tr>
                  <th>Selecionar</th>
                  <th>ID</th>
                  <th>Código</th>
                  <th>Nome</th>
                  <th>Risco</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {activeProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <ProductCheckbox
                        aria-label={`Selecionar ${product.name}`}
                        name="selectedProducts"
                        value={product.id}
                      />
                    </td>
                    <td>{product.id}</td>
                    <td>{product.code}</td>
                    <td>{product.name}</td>
                    <td>{product.riskClass}</td>
                    <td>{product.status}</td>
                  </tr>
                ))}
              </tbody>
            </ProductsTable>
          </ProductsTableBody>
        </ProductsTableBox>
      </Form>
    </PageLayout>
  );
}
