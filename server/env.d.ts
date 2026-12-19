declare interface AppVariables {
    currentUser: string
}

declare type AppBindings = {
    Bindings: Env
    Variables: AppVariables
}

declare type AppContext = Context<AppBindings>