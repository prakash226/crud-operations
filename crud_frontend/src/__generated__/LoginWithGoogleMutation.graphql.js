/**
 * @generated SignedSource<<422661092e01a833df22bf197b4c7419>>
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
    "name": "token"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "idTokenStr",
        "variableName": "token"
      }
    ],
    "concreteType": "LoginResponse",
    "kind": "LinkedField",
    "name": "loginWithGoogle",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "token",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "userId",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "expiresAt",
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
    "name": "LoginWithGoogleMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "LoginWithGoogleMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "9858909a253dc3f30a661943bf5ae27d",
    "id": null,
    "metadata": {},
    "name": "LoginWithGoogleMutation",
    "operationKind": "mutation",
    "text": "mutation LoginWithGoogleMutation(\n  $token: String!\n) {\n  loginWithGoogle(idTokenStr: $token) {\n    token\n    userId\n    expiresAt\n  }\n}\n"
  }
};
})();

node.hash = "45b34a61cce108d91ff3eb5d09cc2e7d";

export default node;
