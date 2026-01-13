import { Router } from "express";

type TRouteType = {
    path: string,
    route: Router
}

const appRouter = Router();

const routes: TRouteType[] = [

]

routes.forEach(r => appRouter.use(r.path, r.route))
export default appRouter