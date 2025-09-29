import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';

import { Toaster } from 'sonner';
import { ClientInformation } from './08-use-suspense/ClientInformation';
import { getUserAction } from './08-use-suspense/actions/get-user.action';
import { ProfessionalApp } from './09-useContext/ProfessionalApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster position="top-right" richColors />
    {/* <HooksApp /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksApp /> */}
    {/* <ScrambleWords /> */}
    {/* <MemoCounter /> */}
    {/* <InstagromApp /> */}
    {/* <Suspense */}
    {/*   fallback={ */}
    {/*     <div className="flex flex-col bg-gradient"> */}
    {/*       <h1 className="text-2xl">Cargando...</h1> */}
    {/*     </div> */}
    {/*   } */}
    {/* > */}
    {/*   <ClientInformation getUser={getUserAction(1000)} /> */}
    {/* </Suspense> */}
    <ProfessionalApp />
  </StrictMode>,
);
