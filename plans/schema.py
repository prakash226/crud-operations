import strawberry
from typing import List, Optional
from datetime import date
import base64

from .models import Plan
from backend_api.pagination import PageInfo


# Type
@strawberry.type
class PlanType:
    id: strawberry.ID
    name: str
    start_date: date
    end_date: date
    created_at: str


def plan_to_type(plan: Plan) -> PlanType:
    return PlanType(
        id=plan.id,
        name=plan.name,
        start_date=plan.start_date,
        end_date=plan.end_date,
        created_at=plan.created_at.isoformat(),


    )


def encode_cursor(plan_id: int) -> str:
    return base64.b64encode(f"plan:{plan_id}".encode()).decode()


def decode_cursor(cursor: str) -> int:
    decoded = base64.b64decode(cursor).decode()
    return int(decoded.split(":")[1])


@strawberry.type
class PlanEdge:
    node: PlanType
    cursor: str


@strawberry.type
class PlanConnection:
    edges: List[PlanEdge]
    pageInfo: PageInfo


@strawberry.type
class Query:

    @strawberry.field
    def plansConnection(self, first: int = 10, after: Optional[str] = None, search: Optional[str] = None) -> PlanConnection:

        qs = Plan.objects.order_by("id")

        if search:
            qs = qs.filter(name__icontains=search)

        if after:
            last_id = decode_cursor(after)
            qs = qs.filter(id__gt=last_id)

        result = list(qs[:first + 1])

        has_next_page = len(result) > first

        if has_next_page:
            result.pop()

        edges = [
            PlanEdge(
                node=plan_to_type(plan),
                cursor=encode_cursor(plan.id)
            )
            for plan in result
        ]

        return PlanConnection(
            edges=edges,
            pageInfo=PageInfo(
                hasNextPage=has_next_page,
                hasPreviousPage=after is not None,
                startCursor=edges[0].cursor if edges else None,
                endCursor=edges[-1].cursor if edges else None,
            )
        )


@strawberry.input
class PlanInput:
    name: str
    start_date: date
    end_date: date


@strawberry.input
class PlanUpdateInput:
    name: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None


@strawberry.type
class Mutation:

    @strawberry.mutation
    def create_plan(self, data: PlanInput) -> PlanType:
        plan = Plan.objects.create(**data.__dict__)
        return plan_to_type(plan)

    @strawberry.mutation
    def update_plan(
        self,
        id: int,
        data: PlanUpdateInput
    ) -> Optional[PlanType]:

        try:
            plan = Plan.objects.get(pk=id)
        except Plan.DoesNotExist:
            return None

        for field, value in data.__dict__.items():
            if value is not None:
                setattr(plan, field, value)

        plan.save()
        return plan_to_type(plan)

    @strawberry.mutation
    def delete_plan(self, id: int) -> strawberry.ID:
        deleted, _ = Plan.objects.filter(pk=id).delete()
        return id if deleted else None
