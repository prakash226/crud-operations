# import strawberry
# from typing import List, Optional
# from datetime import date
# from .models import User


# @strawberry.type
# class UserType:
#     id: int
#     username: str
#     email: str
#     fullname: str
#     date_of_birth: date
#     created_at: str
#     updated_at: str


# # inputs
# @strawberry.input
# class UserInput:
#     username: str
#     email: str
#     first_name: str
#     last_name: str
#     date_of_birth: date


# @strawberry.input
# class UserUpdateInput:
#     username: Optional[str] = None
#     email: Optional[str] = None
#     first_name: Optional[str] = None
#     last_name: Optional[str] = None
#     date_of_birth: Optional[str] = None


# # error types

# @strawberry.type
# class ValidationError:
#     field: str
#     message: str


# @strawberry.type
# class UserError:
#     message: str
#     errors: Optional[list[ValidationError]] = None


# @strawberry.type
# class SuccessResponse:
#     success: bool
#     message: str


# # Union Types for responses
# CreateUserResponse = strawberry.union(
#     "CreateUserResponse", [UserType, UserError])
# UpdateUserResponse = strawberry.union(
#     "UpdateUserResponse", [UserType, UserError])
# DeleteUserResponse = strawberry.union(
#     "DeleteUserResponse", [SuccessResponse, UserError])
