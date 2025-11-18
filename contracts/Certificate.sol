// SPDX-License-Identifier: MIT
pragma solidity ^0.8.4;

contract Certificate {
    struct CertInfo {
        uint256 timestamp;
        bool exists;
    }

    mapping(string => CertInfo) private certificates;

    event CertificateStored(string certHash, uint256 timestamp);

    function storeCertificate(string memory certHash) public {
        require(!certificates[certHash].exists, "Certificate already stored");

        certificates[certHash] = CertInfo({
            timestamp: block.timestamp,
            exists: true
        });

        emit CertificateStored(certHash, block.timestamp);
    }

    function verifyCertificate(string memory certHash)
        public
        view
        returns (bool exists, uint256 timestamp)
    {
        CertInfo memory info = certificates[certHash];
        return (info.exists, info.timestamp);
    }
}
