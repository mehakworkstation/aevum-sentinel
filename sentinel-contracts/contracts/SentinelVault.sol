// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {IERC20} from '@openzeppelin/contracts/token/ERC20/IERC20.sol';
import {SafeERC20} from '@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol';
import {ReentrancyGuard} from '@openzeppelin/contracts/utils/ReentrancyGuard.sol';

/// @notice Single-owner testnet vault for a trusted standard ERC20 token.
contract SentinelVault is ReentrancyGuard {
    using SafeERC20 for IERC20;
    IERC20 public immutable token;
    address public immutable owner;
    bool public paused;
    uint256 public dailyLimit;
    uint256 public paymentLimit;
    uint256 public reviewThreshold;
    mapping(address => bool) public recipients;
    mapping(address => bool) public agents;
    mapping(bytes32 => bool) public paid;
    mapping(uint256 => uint256) public spent;
    event PolicyChanged(uint256 daily, uint256 payment, uint256 review);
    event RecipientChanged(address indexed recipient, bool allowed);
    event AgentChanged(address indexed agent, bool allowed);
    event PauseChanged(bool paused);
    event Settled(bytes32 indexed invoice, address indexed recipient, address indexed actor, uint256 amount);
    event Withdrawn(uint256 amount);
    error Unauthorized(); error Invalid(); error Paused(); error Duplicate(); error RecipientDenied(); error Limit(); error ReviewRequired(); error Expired();
    modifier onlyOwner() { if (msg.sender != owner) revert Unauthorized(); _; }
    constructor(address asset, uint256 daily, uint256 payment, uint256 review) {
        if (asset.code.length == 0) revert Invalid();
        token = IERC20(asset); owner = msg.sender; _policy(daily,payment,review);
    }
    function _policy(uint256 daily,uint256 payment,uint256 review) internal {
        if (daily == 0 || payment == 0 || payment > daily || review > payment) revert Invalid();
        dailyLimit=daily; paymentLimit=payment; reviewThreshold=review;
        emit PolicyChanged(daily,payment,review);
    }
    function setPolicy(uint256 daily,uint256 payment,uint256 review) external onlyOwner { _policy(daily,payment,review); }
    function setRecipient(address recipient,bool allowed) external onlyOwner { if(recipient==address(0)||recipient==address(this)) revert Invalid(); recipients[recipient]=allowed; emit RecipientChanged(recipient,allowed); }
    function setAgent(address agent,bool allowed) external onlyOwner { if(agent==address(0)) revert Invalid(); agents[agent]=allowed; emit AgentChanged(agent,allowed); }
    function setPaused(bool value) external onlyOwner { paused=value; emit PauseChanged(value); }
    function pay(bytes32 invoice,address recipient,uint256 amount,uint256 deadline) external nonReentrant {
        if(msg.sender!=owner && !agents[msg.sender]) revert Unauthorized();
        if(paused) revert Paused();
        if(invoice==bytes32(0)||amount==0) revert Invalid();
        if(block.timestamp>=deadline) revert Expired();
        if(paid[invoice]) revert Duplicate();
        if(!recipients[recipient]) revert RecipientDenied();
        uint256 day=block.timestamp/1 days;
        if(amount>paymentLimit || spent[day]+amount>dailyLimit) revert Limit();
        if(msg.sender!=owner && amount>reviewThreshold) revert ReviewRequired();
        paid[invoice]=true; spent[day]+=amount;
        token.safeTransfer(recipient,amount);
        emit Settled(invoice,recipient,msg.sender,amount);
    }
    /// @notice Owner recovery is deliberately outside payment limits, only while paused.
    function withdraw(uint256 amount) external onlyOwner nonReentrant {
        if(!paused || amount==0) revert Invalid(); token.safeTransfer(owner,amount); emit Withdrawn(amount);
    }
}
