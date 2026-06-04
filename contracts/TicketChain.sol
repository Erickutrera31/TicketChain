// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract TicketChain is ERC721 {

    struct Ticket {
        uint id;
        string evento;
        address propietario;
        bool usado;
    }

    uint public contadorTickets;

    mapping(uint => Ticket) public tickets;

    constructor() ERC721("TicketChain", "TICKET") {}

    function crearTicket(
        string memory _evento,
        address _propietario
    ) public {

        contadorTickets++;

        tickets[contadorTickets] = Ticket(
            contadorTickets,
            _evento,
            _propietario,
            false
        );

        _safeMint(_propietario, contadorTickets);
    }

    function transferirTicket(
        uint _id,
        address nuevoPropietario
    ) public {

        require(
            ownerOf(_id) == msg.sender,
            "No eres el propietario del NFT"
        );

        safeTransferFrom(
            msg.sender,
            nuevoPropietario,
            _id
        );

        tickets[_id].propietario = nuevoPropietario;
    }

    function usarTicket(uint _id) public {
        require(_ownerOf(_id) != address(0), "Ticket no existe");
        tickets[_id].usado = true;
    }

    function obtenerPropietario(
        uint _id
    )
    public
    view
    returns(address)
    {
        return ownerOf(_id);
    }

    function ticketUsado(
        uint _id
    )
    public
    view
    returns(bool)
    {
        return tickets[_id].usado;
    }
}