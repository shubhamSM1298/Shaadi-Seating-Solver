# Garam Baithak: floor plan screen

React + Vite front end for the seating solver.

## Run it (two terminals)

1. Backend (from the `backend` folder):

       python -m uvicorn app:app --port 8000

2. Front end (from this `frontend` folder):

       npm install
       npm run dev

Open http://localhost:5173. In development the screen sends `/api` calls to port 8000, so there is nothing to configure.

## Use it

1. Seat everyone: the solver places every group.
2. Select a table to see who sits there and why.
3. Add late guests: the plan repairs itself. Gold arrows show who moved, the green ring marks the new group.
4. Undo last change, Start over, or Try another wedding (Grand Hall or Courtyard Hall).

## Deploying (Day 3)

Set `VITE_API_URL` to the API address (see `.env.example`), run `npm run build`, and upload `dist/` to Amplify Hosting.
