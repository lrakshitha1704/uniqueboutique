import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <AdminPageHeader
        title="Add New Product"
        description="Create a new saree, dress, or fabric listing for the boutique."
      />
      <ProductForm />
    </div>
  );
}
