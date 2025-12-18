import strawberry
from crud.schema import Query as CrudQuery, Mutation as CrudMutation
from authapp.schema import AuthMutation
from plans.schema import Query as PlanQuery, Mutation as PlanMutation


@strawberry.type
class Query(CrudQuery, PlanQuery):
    pass


@strawberry.type
class Mutation(CrudMutation, AuthMutation, PlanMutation):
    pass


schema = strawberry.Schema(
    query=Query,
    mutation=Mutation,
)
