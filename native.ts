import { CspPolicies, ConnectSrc } from "@main/csp";

CspPolicies["https://trakt.tv"] = ConnectSrc;
CspPolicies["https://*.trakt.tv"] = ConnectSrc;
CspPolicies["https://*.themoviedb.org"] = ConnectSrc;
