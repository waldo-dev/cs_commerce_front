import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function TiendaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mi Tienda</h1>
        <p className="text-gray-600 mt-2">Configura la información de tu tienda</p>
      </div>

      <Card>
        <div className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de la Tienda
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ingresa el nombre de tu tienda"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe tu tienda"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <p className="text-gray-500">Haz clic para subir un logo</p>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button>Guardar Cambios</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

