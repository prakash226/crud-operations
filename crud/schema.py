import strawberry
from typing import List, Optional
from datetime import date
from .models import User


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


@strawberry.input
class UserInput:
    username: str
    email: str
    first_name: str
    last_name: str
    date_of_birth: Optional[date] = None


@strawberry.input
class UserUpdateInput:
    username: Optional[str] = None
    email: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    date_of_birth: Optional[date] = None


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
    )


# ========== QUERIES ========== #
@strawberry.type
class Query:

    @strawberry.field
    def users(self, search: Optional[str] = None) -> List[UserType]:

        query_search = User.objects.all()

        if search:
            query_search = query_search.filter(username__icontains=search)

        return [user_to_type(user) for user in query_search]

    @strawberry.field
    def user(self, id: int) -> Optional[UserType]:
        try:
            user = User.objects.get(pk=id)
            return user_to_type(user)
        except User.DoesNotExist:
            return None


# ========== MUTATIONS ========== #
@strawberry.type
class Mutation:

    @strawberry.mutation
    def create_user(self, data: UserInput) -> UserType:
        user = User.objects.create(
            username=data.username,
            email=data.email,
            first_name=data.first_name,
            last_name=data.last_name,
            date_of_birth=data.date_of_birth,
        )
        return user_to_type(user)

    @strawberry.mutation
    def update_user(self, id: int, data: UserUpdateInput) -> Optional[UserType]:
        try:
            user = User.objects.get(pk=id)
        except User.DoesNotExist:
            return None

        if data.username is not None:
            user.username = data.username
        if data.email is not None:
            user.email = data.email
        if data.first_name is not None:
            user.first_name = data.first_name
        if data.last_name is not None:
            user.last_name = data.last_name
        if data.date_of_birth is not None:
            user.date_of_birth = data.date_of_birth

        user.save()
        return user_to_type(user)

    @strawberry.mutation
    def delete_user(self, id: int) -> bool:
        try:
            user = User.objects.get(pk=id)
            user.delete()
            return True
        except User.DoesNotExist:
            return False


schema = strawberry.Schema(query=Query, mutation=Mutation)
