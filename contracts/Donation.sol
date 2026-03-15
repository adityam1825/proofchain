// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Donation {

    struct DonationRecord {
        string donationId;
        uint amount;
        address donor;
        uint timestamp;
    }

    DonationRecord[] public donations;

    function donate(string memory _donationId) public payable {

        require(msg.value > 0, "Donation must be greater than zero");

        donations.push(
            DonationRecord(
                _donationId,
                msg.value,
                msg.sender,
                block.timestamp
            )
        );
    }

    function getDonation(uint index)
        public
        view
        returns(string memory,uint,address,uint)
    {
        DonationRecord memory d = donations[index];

        return(
            d.donationId,
            d.amount,
            d.donor,
            d.timestamp
        );
    }

}