// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ERC20} from '@openzeppelin/contracts/token/ERC20/ERC20.sol';
contract MockUSD is ERC20 {
    constructor() ERC20('Local practice token','MOCKUSD') { _mint(msg.sender,1000000 * 10**6); }
    function decimals() public pure override returns(uint8){return 6;}
}
