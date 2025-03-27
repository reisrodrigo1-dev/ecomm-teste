import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  orderStatusByName,
  paymentMethodsById,
  paymentMethodsByName,
} from "@/constants/orders-data";
import Link from "next/link";

interface UserOrdersDetailsProps {
  produtos: OrderDetailsItems[];
  details: Pick<
    OrderDetails,
    "PaymentOperatorId" | "OriginalPriceMoney" | "OrderStatusId" | "Financial"
  >;
}

const UserOrdersDetails = async ({
  produtos,
  details,
}: UserOrdersDetailsProps) => {
  const pixLink =
    paymentMethodsByName.OpenPix.id === details.PaymentOperatorId &&
    orderStatusByName["Pagamento Pendente"] === details.OrderStatusId &&
    details.Financial.OrderFinancialPayments[0].Link;

  return (
    <Table>
      <TableCaption className="w-full">
        <div className="col">
          Total: {details.OriginalPriceMoney}
          {pixLink && (
            <Link target="_blank" className="space-x-4" href={pixLink}>
              <span>Link para pagamento:</span>
              <span className="underline">{pixLink}</span>
            </Link>
          )}
        </div>
      </TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>Produtos</TableHead>
          <TableHead>Forma de pagamento</TableHead>
          <TableHead>Valor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {produtos.map((item) => (
          <TableRow key={item.OrderItemId}>
            <TableCell>{item.ProductName}</TableCell>
            <TableCell>
              {paymentMethodsById[details.OrderStatusId].name}
            </TableCell>
            <TableCell>{item.TotalPriceMoney}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export { UserOrdersDetails };
