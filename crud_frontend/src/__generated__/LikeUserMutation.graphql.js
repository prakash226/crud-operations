/**
 * @generated SignedSource<<b7fb5965cf5316a22317e6b8bd03172b>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* eslint-disable */

'use strict';

var node = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "unlike"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      },
      {
        "kind": "Variable",
        "name": "unlike",
        "variableName": "unlike"
      }
    ],
    "concreteType": "UserType",
    "kind": "LinkedField",
    "name": "likeUser",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "likesCount",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "LikeUserMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "LikeUserMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "b995244462ecc984653ed601e5da0f93",
    "id": null,
    "metadata": {},
    "name": "LikeUserMutation",
    "operationKind": "mutation",
    "text": "mutation LikeUserMutation(\n  $id: Int!\n  $unlike: Boolean!\n) {\n  likeUser(id: $id, unlike: $unlike) {\n    id\n    likesCount\n  }\n}\n"
  }
};
})();

node.hash = "e5196dfd043eaa9fb4b8ae4b05ec1f1d";

export default node;
