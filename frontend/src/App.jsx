import React, { useState } from 'react';

export default function TicketDashboard() {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' o 'table'

  // Datos de ejemplo simulando lo que vendrá del backend en Rust
  const [tickets] = useState([
    { id: '10001', title: 'Impresora sin red', priority: 'Alta', status: 'todo', resolvedBy: null },
    { id: '10002', title: 'Error en base de datos', priority: 'Media', status: 'doing', resolvedBy: 'Andres' },
    { id: '10003', title: 'Cambio de teclado', priority: 'Baja', status: 'done', resolvedBy: 'Carlos' },
  ]);

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      
      {/* SIDEBAR LATERAL */}
      <aside className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-slate-700">
          TicketSys
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-6">
            + Nuevo Ticket
          </button>
          <a href="#" className="block py-2 px-3 rounded bg-slate-700">Dashboard</a>
          <a href="#" className="block py-2 px-3 hover:bg-slate-700 rounded text-slate-300">Mis Resueltos</a>
        </nav>
        {/* Perfil (Lo que marcaste abajo a la izquierda) */}
        <div className="p-4 border-t border-slate-700 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-500"></div>
          <span className="text-sm font-medium">Técnico IT</span>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* HEADER SUPERIOR */}
        <header className="bg-white p-4 shadow-sm flex justify-between items-center z-10">
          <h1 className="text-xl font-semibold text-gray-800">Panel de Control</h1>
          
          {/* Toggle para cambiar de vista */}
          <div className="flex bg-gray-200 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('kanban')}
              className={`px-4 py-1 rounded text-sm font-medium ${viewMode === 'kanban' ? 'bg-white shadow' : 'text-gray-500'}`}
            >
              Board
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`px-4 py-1 rounded text-sm font-medium ${viewMode === 'table' ? 'bg-white shadow' : 'text-gray-500'}`}
            >
              Lista
            </button>
          </div>
        </header>

        {/* AREA DE TRABAJO (Scrollable) */}
        <div className="flex-1 overflow-x-auto overflow-y-auto p-6">
          
          {viewMode === 'kanban' ? (
            /* --- VISTA KANBAN --- */
            <div className="flex gap-6 h-full items-start">
              
              {/* Columna: TO DO */}
              <div className="w-80 bg-gray-200/50 rounded-lg p-4 flex flex-col gap-3 min-h-[200px]">
                <h2 className="font-semibold text-gray-700 flex justify-between">
                  To Do <span className="text-sm bg-gray-300 px-2 rounded-full text-gray-600">1</span>
                </h2>
                {tickets.filter(t => t.status === 'todo').map(ticket => (
                  <div key={ticket.id} className="bg-white p-4 rounded-md shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                    <span className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded font-medium mb-2 inline-block">{ticket.priority}</span>
                    <h3 className="text-sm font-medium text-gray-800">{ticket.title}</h3>
                    <p className="text-xs text-gray-400 mt-2">#{ticket.id}</p>
                  </div>
                ))}
              </div>

              {/* Columna: DOING */}
              <div className="w-80 bg-gray-200/50 rounded-lg p-4 flex flex-col gap-3 min-h-[200px]">
                <h2 className="font-semibold text-gray-700 flex justify-between">
                  Doing <span className="text-sm bg-gray-300 px-2 rounded-full text-gray-600">1</span>
                </h2>
                {tickets.filter(t => t.status === 'doing').map(ticket => (
                  <div key={ticket.id} className="bg-white p-4 rounded-md shadow-sm border-l-4 border-yellow-400">
                    <h3 className="text-sm font-medium text-gray-800">{ticket.title}</h3>
                    <p className="text-xs text-gray-500 mt-2">Atendiendo: {ticket.resolvedBy}</p>
                  </div>
                ))}
              </div>

              {/* Columna: DONE */}
              <div className="w-80 bg-gray-200/50 rounded-lg p-4 flex flex-col gap-3 min-h-[200px]">
                <h2 className="font-semibold text-gray-700 flex justify-between">
                  Done <span className="text-sm bg-gray-300 px-2 rounded-full text-gray-600">1</span>
                </h2>
                {tickets.filter(t => t.status === 'done').map(ticket => (
                  <div key={ticket.id} className="bg-white p-4 rounded-md shadow-sm opacity-75">
                    <h3 className="text-sm font-medium line-through text-gray-500">{ticket.title}</h3>
                    <p className="text-xs text-green-600 mt-2 font-medium">Resuelto por: {ticket.resolvedBy}</p>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            /* --- VISTA TABLA (Placeholder) --- */
            <div className="bg-white rounded-lg shadow w-full p-8 text-center text-gray-500">
              Aquí irá la tabla de lista opcional (Componente TicketsTable)
            </div>
          )}

        </div>
      </main>
    </div>
  );
}