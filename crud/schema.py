import strawberry
from typing import List, Optional
from datetime import date
from .models import User
import base64
from backend_api.pagination import PageInfo


@strawberry.type
class UserType:
    id: strawberry.ID
    username: str
    email: str
    first_name: str
    last_name: str
    date_of_birth: Optional[date]
    created_at: str
    updated_at: str
    city: Optional[str]
    state: Optional[str]
    country: Optional[str]
    likes_count: int


@strawberry.input
class UserInput:
    username: str
    email: str
    first_name: str
    last_name: str
    date_of_birth: Optional[date] = None
    city: Optional[str] = None
    state: Optional[str] = None
    country: Optional[str] = None


@strawberry.input
class UserUpdateInput:
    username: Optional[str] = None
    email: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    date_of_birth: Optional[date] = None
    city: Optional[str] = None
    state: Optional[str] = None
    country: Optional[str] = None


def user_to_type(user: User) -> UserType:
    return UserType(
        id=user.id,
        username=user.username,
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        date_of_birth=user.date_of_birth,
        created_at=user.created_at.isoformat(),
        updated_at=user.updated_at.isoformat(),
        city=user.city,
        state=user.state,
        country=user.country,
        likes_count=user.likes_count,
    )


def encode_cursor(user_id: int) -> str:
    return base64.b64encode(f"user:{user_id}".encode()).decode()


def decode_cursor(cursor: str) -> int:
    decoded = base64.b64decode(cursor).decode()
    return int(decoded.split(":")[1])


@strawberry.type
class UserEdge:
    node: UserType
    cursor: str


# @strawberry.type
# class PageInfo:
#     hasNextPage: bool
#     hasPreviousPage: bool
#     startCursor: Optional[str]
#     endCursor: Optional[str]


@strawberry.type
class UserConnection:
    edges: List[UserEdge]
    pageInfo: PageInfo


@strawberry.type
class Query:

    @strawberry.field
    def users(self, search: Optional[str] = None) -> List[UserType]:
        qs = User.objects.all()

        if search:
            qs = qs.filter(username__icontains=search)

        return [user_to_type(user) for user in qs]

    @strawberry.field
    def usersConnection(
        self,
        first: int = 10,
        after: Optional[str] = None
    ) -> UserConnection:

        qs = User.objects.order_by("id")

        if after:
            last_id = decode_cursor(after)
            qs = qs.filter(id__gt=last_id)

        result = list(qs[: first + 1])

        has_next_page = len(result) > first
        if has_next_page:
            result.pop()

        edges = [
            UserEdge(
                node=user_to_type(user),
                cursor=encode_cursor(user.id)
            )
            for user in result
        ]

        end_cursor = edges[-1].cursor if edges else None

        start_cursor = edges[0].cursor if edges else None

        return UserConnection(
            edges=edges,
            pageInfo=PageInfo(
                hasNextPage=has_next_page,
                hasPreviousPage=after is not None,
                startCursor=start_cursor,
                endCursor=end_cursor,
            )
        )

    @strawberry.field
    def user(self, id: int) -> Optional[UserType]:
        try:
            return user_to_type(User.objects.get(pk=id))
        except User.DoesNotExist:
            return None


@strawberry.type
class Mutation:

    @strawberry.mutation
    def create_user(self, data: UserInput) -> UserType:
        user = User.objects.create(**data.__dict__)
        return user_to_type(user)

    @strawberry.mutation
    def update_user(self, id: int, data: UserUpdateInput) -> Optional[UserType]:
        try:
            user = User.objects.get(pk=id)
        except User.DoesNotExist:
            return None

        for field, value in data.__dict__.items():
            if value is not None:
                setattr(user, field, value)

        user.save()
        return user_to_type(user)

    @strawberry.mutation
    def delete_user(self, id: int) -> bool:
        return User.objects.filter(pk=id).delete()[0] > 0

    @strawberry.mutation
    def like_user(self, id: int, unlike: bool = False) -> UserType:
        user = User.objects.get(pk=id)

        if unlike:
            user.likes_count = max(0, user.likes_count - 1)
        else:
            user.likes_count += 1

        user.save()
        return user_to_type(user)
