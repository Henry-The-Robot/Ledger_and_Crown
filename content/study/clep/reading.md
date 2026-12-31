---
title: "Financial accounting basics: a reading for ten concepts"
created: 2026-10-23
author: sonnet-mba-builder
use-when: the control arm of the MBA study needs a plain reading on the ten financial-accounting concepts (S1 to S10), about 25 minutes, with no game story and no test items
---

# Financial accounting basics: ten concepts

Word count: 3872

This reading covers ten ideas in a fixed order. Each one has a definition, the reasoning behind it, one worked example with every step shown, and the mistake people make most often. The ideas build on each other. Read them in order. The numbers are made up, and every sum has been recomputed. A careful reader needs about 25 minutes.

Check: `python knowledge/mba/study/clep-fa-slice/test_reading.py`. The definitions follow the curriculum's accepted terms in `knowledge/mba/study/clep-fa-slice/DEFINITIONS.md` and the first-year sessions of the financial accounting module.

## S1 The accounting equation, and owner's equity that can be negative

**Definition.** The accounting equation says that assets = liabilities + owner's equity. Assets are things the business owns that have value. Liabilities are amounts the business owes to others. Owner's equity is what is left for the owner after the liabilities are paid. It is also called the owner's claim on the assets.

**Why it holds.** Every asset was paid for by someone. Either an outsider lent the money, which creates a liability, or the owner supplied it or earned it, which creates equity. So the two sides of the equation are two views of the same resources. One side says what the business has. The other side says who has a claim on it. They cannot differ, because each transaction changes both sides by the same amount.

**Rearranging.** Owner's equity = assets − liabilities. This form is the one you use most often. You list what the business has, subtract what it owes, and the difference is the owner's equity. The statement of a business's financial position, the balance sheet, is just this equation written out with every line item.

**Negative equity.** Equity is a residual, so nothing stops it from being below zero. If the debts are larger than the assets, the owner's equity is negative. That means that even if the business sold everything at the listed values, it could not pay everyone. The owner would owe more than the business holds. Lenders watch for this, because a business with negative equity has little to offer them if it fails.

**Worked example.** A pottery studio owns Cash 1,800, Inventory 2,600 and Equipment 5,400. It owes suppliers 3,100 and a bank 5,200.
1. Total assets = 1,800 + 2,600 + 5,400 = 9,800.
2. Total liabilities = 3,100 + 5,200 = 8,300.
3. Owner's equity = 9,800 − 8,300 = 1,500.
4. Check: 8,300 + 1,500 = 9,800, so the two sides agree.

Now suppose a different studio holds assets of 6,000 and owes 7,500. Its owner's equity is 6,000 − 7,500 = -1,500. The number is negative, and it is a correct answer, not an error.

**Common mistake.** Reading owner's equity as cash the owner could take out today. Equity is a measure of claim on the assets. It is not a pile of money. A studio with 1,500 of equity may hold almost no cash, because most of its assets are equipment and stock.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/01-accounting-equation.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 1, the accounting equation.

## S2 Inventory at cost, and cost of goods sold only when sold

**Definition.** Inventory is the goods a business holds for sale. It is recorded at what the business paid for it, its cost. Cost of goods sold is the cost of the units that were actually sold during the period. It is an expense, and it is recorded at the moment of sale, not at the moment of purchase.

**Why it works this way.** Buying goods does not make the business any poorer. It swaps one asset, cash, for another asset, inventory. The business is still worth the same amount on the day of the purchase. The expense happens only when the goods leave in a sale, because then the asset is used up and revenue comes in to match it. Putting the cost beside the revenue it helped to earn is the matching idea: expenses are recorded in the same period as the revenue they produced.

**The flow.** Goods bought go into inventory. Goods sold come out of inventory and into cost of goods sold. What is left on the shelf is ending inventory, and it stays on the balance sheet as an asset. For one product bought at a single price, the arithmetic is simple. Cost of goods sold = units sold × unit cost. Ending inventory = units left × unit cost.

**Worked example.** A lamp shop buys 50 lamps at $18 each and sells 31 of them at $30 each.
1. Purchase cost = 50 × 18 = 900. This goes into inventory.
2. Cost of goods sold = 31 × 18 = 558.
3. Ending inventory = 19 lamps × 18 = 342.
4. Check: 558 + 342 = 900, so every dollar spent is accounted for.
5. Revenue = 31 × 30 = 930.
6. Gross profit = 930 − 558 = 372.

Notice what did not happen. The cost of the 19 unsold lamps is not an expense this period. It is an asset worth 342, and it becomes an expense only when those lamps are sold.

**Common mistake.** Treating the whole purchase of 900 as the period's expense. That would show profit of only 930 − 900 = 30, which understates the true 372, and the 19 lamps still on the shelf would vanish from the books. Only the cost of units sold is charged against revenue.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/04-inventory-and-cogs.md`, first half only. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 9, inventory and cost of goods sold.

## S3 Gross profit, gross margin and markup

**Definition.** Gross profit is revenue minus cost of goods sold. Gross margin is gross profit as a share of the selling price. Markup is the amount added to cost to reach the selling price, usually quoted as a share of cost. The dollar profit is one number. The two percentages are the same profit measured against two different bases.

**Formulas.**
- gross profit = price − cost
- gross margin = (price − cost) ÷ price
- markup = (price − cost) ÷ cost

**The relationship.** The base for margin is the price. The base for markup is the cost. Because the price is larger than the cost, the margin is always the smaller percentage. Markup is the sort of number a seller uses to set a price from a cost. Margin is the sort of number an analyst uses to read the income statement, because it is a share of sales.

**Worked example.** A shop buys a vase for 64 and sells it for 80.
1. Gross profit = 80 − 64 = 16.
2. Markup on cost = 16 ÷ 64 = 25%.
3. Gross margin = 16 ÷ 80 = 20%.
4. Check: markup ÷ (1 + markup) = 0.25 ÷ 1.25 = 0.20, which is the margin.

Setting a price from a markup works the other way. Suppose a shop pays 44 for an item and wants a 50% markup on cost. The price = 44 × 1.5 = 66. The profit is 22, and the margin = 22 ÷ 66 = 33.33%. A 50% markup gives only a one-third margin.

**Common mistake.** Reading a 25% markup as a 25% margin, or the reverse. A shop that wants a 25% margin and adds a 25% markup to cost will fall short of its goal. The margin from a 25% markup is only 20%. Always ask which base the percentage uses.

**Source.** `knowledge/mba/study/clep-fa-slice/DEFINITIONS.md` (markup section, with the cost-plus example from the managerial accounting text) and `knowledge/mba/modules/C1-financial-accounting/sessions/09-ratio-analysis.md` for gross margin.

## S4 Accrual basis: revenue at delivery, not at payment

**Definition.** Under the accrual basis of accounting, revenue is recognized when it is earned, which means when the goods are delivered or the service is done. It does not wait for the cash to arrive. Expenses are recognized when the cost is used up to earn that revenue, not when the cash goes out. The other way of keeping books, the cash basis, records only cash coming in and going out.

**Why accrual is used.** Cash timing can be arbitrary. A client may pay in the month of the work, a month later or a quarter later, for reasons that have nothing to do with how much the business did. Accrual accounting ties the record to the work. It shows what the business accomplished in a period. That makes the profit for one period comparable with the next.

**The test for recognition.** Ask two questions. Has the business done what it promised, by delivering the goods or finishing the service? Is the amount fixed or reasonably known, with payment expected? If the answers are yes, the revenue belongs in this period, whether or not any cash has changed hands.

**Worked example.** A photographer shoots a wedding on 5 September and bills the couple 2,400. The couple pay on 3 October.
1. On 5 September the service is done, so September revenue = 2,400.
2. September cash received = 0.
3. In September the photographer records revenue of 2,400 and an asset, a claim on the couple, of 2,400.
4. On 3 October the cash arrives. October records the cash coming in and the claim going away. October revenue from this job is 0, because it was recognized in September.

On the cash basis the picture is reversed. September would show nothing, and October would show 2,400 for work done a month before.

**Common mistake.** Waiting for payment to count the sale. That pushes the revenue into a later period and understates the period when the work was done. The reverse mistake also appears: counting revenue before the work is done, which is a way of overstating profit.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/02-accruals-vs-cash.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 3, the accrual basis and revenue recognition.

## S5 Accounts receivable: a claim with a due day, not cash

**Definition.** Accounts receivable is the amount customers owe the business for goods or services already delivered on credit. It is an asset. It is a claim against the customer with a due date. It is not cash, and it cannot pay a bill until the customer pays.

**Why the difference matters.** A receivable shows up on the balance sheet as an asset, and it is part of profit once the revenue is recognized. A business can therefore look healthy on paper and still be short of cash. A supplier, a landlord or an employee does not accept a promise from your customer. They want money. The gap between recording a sale and collecting on it is a main reason profitable businesses run out of cash.

**When it becomes cash.** On the due day the customer pays. The business records cash coming in and the receivable going away by the same amount. Total assets do not change at that moment. One asset was swapped for another. If the customer never pays, the receivable is written down, and that is an expense.

**Worked example.** A print studio holds Cash 2,500 and Accounts receivable 7,000. Its customers will pay those receivables in a month. Today the studio must pay a supplier 4,500.
1. Cash the studio can use today = 2,500. The receivable is not usable today.
2. Bill due = 4,500.
3. Shortfall = 4,500 − 2,500 = 2,000.
4. Total claims on customers are 7,000, which is more than the shortfall, but they arrive next month.

The studio is owed enough to cover the bill, and yet it cannot pay the bill today. It must ask the supplier to wait, find 2,000 elsewhere or chase a customer to pay early.

**Common mistake.** Adding cash and receivables together and calling the total "money available". The two have different timing. A receivable earns its value only on the day it is collected, and only if the customer pays.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/02-accruals-vs-cash.md`, and `knowledge/mba/frameworks/profitable-but-broke.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 7, accounts receivable.

## S6 Unearned revenue: customer deposits are a liability

**Definition.** Unearned revenue is money received from a customer for goods or services the business has not yet delivered. It is a liability. The business owes the customer the delivery, or a refund. As the business delivers, the liability shrinks and revenue is recognized.

**Why a liability.** The cash has come in, but the work has not been done. The business has taken on an obligation. If the business closed tomorrow, it would owe that money back. Counting it as revenue now would overstate the period's results and hide the duty to deliver.

**The mirror image of a receivable.** In S5, the work is done and the cash is not yet in. Here, the cash is in and the work is not yet done. Accrual accounting follows the work in both cases. Revenue follows delivery, not payment, in either direction.

**How it unwinds.** For a prepaid service that runs evenly over time, the revenue is recognized evenly. Each month of the service moves one month's share from unearned revenue to revenue.

**Worked example.** A studio sells a 12-month plan for 3,600, paid in full on 1 November. The plan starts that day.
1. Monthly share = 3,600 ÷ 12 = 300.
2. By 31 December, two months have been delivered (November and December).
3. Revenue earned = 2 × 300 = 600.
4. Unearned revenue at 31 December = 3,600 − 600 = 3,000.
5. The 3,000 stays on the balance sheet as a liability and moves to revenue at 300 a month through the following ten months.

On 1 November the studio had 3,600 more cash and a liability of 3,600. Total equity did not move on that day.

**Common mistake.** Recording the whole 3,600 as revenue on the day of the payment. Cash is not the test. Delivery is. The full amount would sit in the first period, and the next ten months would look as if the studio earned nothing.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/03-revenue-recognition.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 12, current liabilities.

## S7 Accounts payable, notes payable and simple interest

**Definition.** Accounts payable is money the business owes to its suppliers for goods or services bought on credit. A note payable is a written promise to repay a loan, usually to a bank, with interest, on a set date. Both are liabilities. The first is informal and usually carries no interest. The second is a formal borrowing and does.

**Why they differ.** A supplier invoice is a routine part of buying, and the supplier expects to be paid within weeks. A note is a deliberate loan. It has a principal, which is the amount borrowed, a rate and a term, which is the length of time. Interest is the price of using the lender's money for that term.

**Simple interest.** Simple interest is calculated on the principal only. The formula is interest = principal × annual rate × time in years. A term in months is turned into a fraction of a year by dividing by 12. At maturity, the business repays the principal plus the interest.

**Interest is an expense, and it builds up.** Interest accumulates each day the money is borrowed. A business records the interest as an expense in the period it relates to, even if the cash is not paid until maturity. The unpaid interest is a liability, interest payable, until it is paid.

**Worked example.** A shop borrows 12,000 on a five-month note at 9% simple annual interest.
1. Principal = 12,000.
2. Time = 5 ÷ 12 of a year.
3. Interest = 12,000 × 0.09 × 5 ÷ 12 = 450.
4. Amount repaid at maturity = 12,000 + 450 = 12,450.

The same shop also buys 700 of stock from a supplier on credit. That is accounts payable of 700 and an increase in inventory of 700. There is no interest, and the 700 is paid when the supplier bill falls due.

**Common mistake.** Forgetting the time fraction, which yields 12,000 × 0.09 = 1,080. That is the interest for a full year. The loan lasted only five months.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/06-liabilities-and-leases.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 12, accounts payable and notes payable.

## S8 Liquidity: working capital and the current ratio

**Definition.** Liquidity is the ability to pay bills as they fall due. Current assets are cash and the assets expected to turn into cash within a year, such as receivables and inventory. Current liabilities are the debts due within a year. Working capital = current assets − current liabilities. The current ratio = current assets ÷ current liabilities.

**What each measures.** Working capital is a dollar cushion. It says how much would be left over if every current asset were turned into cash and every current debt were paid. The current ratio is the same comparison as a multiple. A ratio of 1.0 means the business has exactly one dollar of current assets for each dollar of current liabilities. A ratio above 1.0 means a cushion. A ratio below 1.0 means that the short-term debts are larger than the short-term assets.

**Reading the ratio carefully.** The ratio treats all current assets alike. But cash pays a bill at once, while inventory must first be sold and a receivable must first be collected. Two businesses with the same ratio can have very different ability to pay this week. That is why analysts also look at how much of the current assets is cash.

**Worked example.** A garden shop holds Cash 4,000, Accounts receivable 6,000 and Inventory 5,000. Its current liabilities are 12,000.
1. Current assets = 4,000 + 6,000 + 5,000 = 15,000.
2. Working capital = 15,000 − 12,000 = 3,000.
3. Current ratio = 15,000 ÷ 12,000 = 1.25.
4. Cash alone covers 4,000 ÷ 12,000 = one third of the current liabilities.

The shop looks safe on the ratio. Yet most of its cushion is stock still to be sold and bills still to be collected. If suppliers demanded payment this week, only the 4,000 of cash would be available at once.

**Common mistake.** Treating a ratio over 1.0 as a guarantee. The ratio says nothing about timing. A business can have a good ratio and still miss a payroll, because the inventory has not sold yet.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/09-ratio-analysis.md` (current ratio only) and `knowledge/mba/modules/C2-managerial-accounting/sessions/09-working-capital-cash-overtrading.md` (the working-capital definition).

## S9 The three statements, and why profit is not cash

**Definition.** Financial statements report on a business in three linked ways. The income statement reports revenue, expenses and net income over a period. The balance sheet reports assets, liabilities and owner's equity at one date. The cash flow statement reports where cash came from and where it went over a period. Net income links the first to the second: it is added to owner's equity. Cash links the second to the third: the ending cash on the cash flow statement is the cash on the balance sheet.

**How they link.** Each period, owner's equity at the end = equity at the start + net income − what the owner withdrew. The cash flow statement then explains the change in the cash line. Together, the three give a full picture. If one is changed, the others must follow, or the balance sheet will stop balancing.

**Profit is not cash.** Net income is measured on the accrual basis. Cash is measured as it comes and goes. The two differ whenever there are receivables, inventory purchases, payables or prepayments. A business can earn a profit and see its cash rise by less, or even fall.

**Worked example.** A small shop starts the year with Cash 5,000 and owner's equity 5,000. Nothing else exists. During the year it sells goods and buys stock on credit. The owner withdraws nothing.

Income statement for the year:
- Revenue 60,000
- Cost of goods sold 36,000
- Gross profit 24,000
- Wages 10,000
- Rent 4,000
- Net income 10,000

Balance sheet at year end:
- Cash 8,000
- Accounts receivable 6,000
- Inventory 4,000
- Total assets 18,000
- Accounts payable 3,000
- Owner's equity 15,000 (5,000 + 10,000)
- Total liabilities and equity 18,000

Cash flow statement for the year:
- Net income 10,000
- Increase in receivables −6,000
- Increase in inventory −4,000
- Increase in payables +3,000
- Cash from operations 3,000
- Cash at start 5,000, cash at end 8,000

Check the links. Assets of 18,000 equal liabilities of 3,000 plus equity of 15,000. Cash rose from 5,000 to 8,000, which is the 3,000 from operations. The shop earned 10,000 and gained only 3,000 of cash. The other 7,000 sits in customers' unpaid bills and in stock, net of what is owed to suppliers.

**Common mistake.** Reading net income as the change in the bank balance. The profit is real, but the bank balance moved by less, and the difference is explained by the cash flow statement.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/08-cash-flow-statement.md` and `knowledge/mba/frameworks/profitable-but-broke.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 5 and Chapter 15.

## S10 The cash flow statement, indirect method

**Definition.** The indirect method is a way of finding cash from operations. It starts with net income and adjusts it for changes in the balance sheet accounts that tie to operations. These adjustments undo the gap between accrual profit and cash.

**The rule for each adjustment.** Ask what a change in the balance sheet line did to cash.
- An increase in a receivable means sales were recorded but not yet collected. Cash is lower than profit. Subtract the increase.
- A decrease in a receivable means customers paid old bills. Cash is higher than profit. Add the decrease.
- An increase in inventory means cash was spent on stock that is still unsold. Subtract the increase.
- A decrease in inventory means stock sold that was paid for earlier. Add the decrease.
- An increase in payables means expenses were recorded but not yet paid. Cash is higher than profit. Add the increase.
- A decrease in payables means old bills were paid. Subtract the decrease.

The pattern is easy to remember. A rise in an asset uses cash, and a rise in a liability provides cash.

**Worked example.** Net income for the year is 18,000. Accounts receivable rose by 2,500, inventory fell by 1,200 and accounts payable fell by 700.
1. Start with net income = 18,000.
2. Receivables rose: subtract 2,500, which leaves 15,500.
3. Inventory fell: add 1,200, which gives 16,700.
4. Payables fell: subtract 700, which gives 16,000.
5. Cash from operations = 16,000.

Apply the same method to the shop in S9. Net income of 10,000, less 6,000 for the rise in receivables, less 4,000 for the rise in inventory, plus 3,000 for the rise in payables gives 3,000. That matches the cash flow statement there, and it matches the actual change in the bank balance.

**Common mistake.** Getting the signs backwards. A reader sees "inventory rose" and adds the increase because the number is positive. The sign follows the effect on cash. A rise in an asset takes cash out, so it is subtracted.

**Source.** `knowledge/mba/modules/C1-financial-accounting/sessions/08-cash-flow-statement.md`. Public backing: OpenStax *Principles of Accounting, Volume 1*, Chapter 5, the indirect method.
