import random
NUMBER = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
SUIT = ['club', 'diamond', 'heart', 'spade']

def create_deck():
    result = []
    for col in SUIT:
        for num in NUMBER:
            result.append((col, num))
    return result

def create_board(existing = []):
    result = existing
    deck = create_deck()
    for card in existing:
        deck.remove(card)

    while len(result) < 5:
        the_card = random.choice(deck)
        deck.remove(the_card)
        result.append(the_card)
    return result

def get_numbers(all_cards):
    numbers = []
    for card in all_cards:
        numbers.append(card[1])
    return numbers

def get_unique(all_cards):
    numbers = get_numbers(all_cards)
    unique = set(numbers)
    return unique

def get_card_by_number(all_cards, number, hand):
    for card in all_cards:
        if card[1] == number:
            hand.append(card)

def get_highest_single_card(all_cards, times, hand, rang):
    rang_copy = rang.copy()
    for i in range(times):
        max_num = max(rang_copy)
        get_card_by_number(all_cards, max_num, hand)
        rang_copy.remove(max_num)


def check_flush(all_cards):
    result = []
    for col in SUIT:
        count = 0
        for card in all_cards:
            if card[0] == col:
                count += 1
        if count >= 5:
            copy = all_cards.copy()
            for card1 in all_cards:
                if card1[0] != col:
                    copy.remove(card1)
            flush = copy.copy()
            num_flush = get_numbers(flush)
            get_highest_single_card(flush, 5, result, num_flush)
            return (True, result, col, copy)
    return (False, None, None, None)

def check_straight(all_cards):
    numbers = get_numbers(all_cards)
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    unique_lst.sort()
    result = []

    for i in range(3):
        possible = set()
        lst = []
        for number in range(5):
            possible.add(unique_lst[-(i + 1)] - 4 + number)
            lst.append(unique_lst[-(i + 1)] - 4 + number)
            lst.sort(reverse = True)
        if possible.issubset(unique):
            for num in lst:
                for card in all_cards:
                    if card[1] == num:
                        result.append(card)
                        break
            return (True, result)

    possible1 = set([2, 3, 4, 5, 14])
    lst1 = [5, 4, 3, 2, 14]
    if possible1.issubset(unique):
        for num in lst1:
                for card in all_cards:
                    if card[1] == num:
                        result.append(card)
                        break
        return (True, result)

    return (False, None)

def check_four(all_cards):
    numbers = get_numbers(all_cards)
    copy = numbers.copy()
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    result = []

    if len(unique) == 2:
        count = 0
        first = unique_lst[0]
        second = unique_lst[1]

        for num in numbers:
            if num == first:
                count += 1

        if count == 4:
            get_card_by_number(all_cards, first, result)
            for card in all_cards:
                if card[1] == second:
                    result.append(card)
                    break
            return (True, result)
        else:
            get_card_by_number(all_cards, second, result)
            for card in all_cards:
                if card[1] == first:
                    result.append(card)
                    break
            return (True, result)

    elif len(unique) == 3:
        rest = numbers.copy()
        for num in unique_lst:
            if num in rest:
                rest.remove(num)
                if num in rest:
                    rest.remove(num)
        if len(set(rest)) == 2:
            return (False, None)
        else:
            get_card_by_number(all_cards, rest[0], result)
            copy = unique_lst.copy()
            copy.remove(rest[0])
            max_num = max(copy)
            for card in all_cards:
                if card[1] == max_num:
                    result.append(card)
                    break

            return (True, result)

    elif len(unique_lst) == 4:
        rest2 = numbers.copy()
        other = []
        for num in unique_lst:
            other.append(num)
            rest2.remove(num)
        if len(set(rest2)) == 1:
            other.remove(rest2[0])
            get_card_by_number(all_cards, rest2[0], result)
            get_highest_single_card(all_cards, 1, result, other)
            return (True, result)
        else:
            return (False, None)
    else:
        return (False, None)

def check_fullhouse(all_cards):
    numbers = get_numbers(all_cards)
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    result = []

    two_time = numbers.copy()
    one_time = numbers.copy()
    for num in unique_lst:
        two_time.remove(num)
        one_time.remove(num)
        if num in two_time:
            two_time.remove(num)
            
    if two_time != []:
        max_thrip = max(two_time)
        one_time.remove(max_thrip)
        one_time.remove(max_thrip)
        if one_time != []:
            max_two = max(one_time)
            get_card_by_number(all_cards, max_thrip, result)
            for i in range(2):
                for card in all_cards:
                    if card[1] == max_two and (card not in result):
                        result.append(card)
                        break
            return (True, result)
        return (False, None)
    return (False, None)

def check_three(all_cards):
    numbers = get_numbers(all_cards)
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    result = []

    if len(unique) == 5:
        rest = numbers.copy()
        other = unique_lst.copy()

        for num in unique_lst:
            rest.remove(num)
        if len(set(rest)) == 1:
            thrip = rest[0]
            other.remove(thrip)
            get_card_by_number(all_cards, thrip, result)
            get_highest_single_card(all_cards, 2, result, other)
            return(True, result)
        else:
            return(False, None)
    else:
        return(False, None)

def check_two_pair(all_cards):
    numbers = get_numbers(all_cards)
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    unique_lst_copy = unique_lst.copy()
    result = []


    if len(unique) == 5:
        rest = numbers.copy()
        for num in unique_lst:
            rest.remove(num)
        if len(set(rest)) == 2:
            for i in range(2):
                max_num = max(rest)
                for card in all_cards:
                    if card[1] == max_num:
                        result.append(card)
                rest.remove(max_num)
                unique_lst_copy.remove(max_num)

            max_res = max(unique_lst_copy)
            for card in all_cards:
                    if card[1] == max_res:
                        result.append(card)

            return(True, result)
        return (False, None)
    elif len(unique) == 4:
        rest = numbers.copy()
        for num in unique_lst:
            rest.remove(num)
        if len(set(rest)) == 3:
            for i in range(2):
                max_num = max(rest)
                for card in all_cards:
                    if card[1] == max_num:
                        result.append(card)
                rest.remove(max_num)
                unique_lst_copy.remove(max_num)
                
            max_num_2 = max(unique_lst_copy)
            for card in all_cards:
                if card[1] == max_num_2:
                    result.append(card)
                    break
            return(True, result)
        return(False, None)
    else:
        return(False, None)

def check_pair(all_cards):
    numbers = get_numbers(all_cards)
    copy_num = numbers.copy()
    unique = get_unique(all_cards)
    unique_lst = list(unique)
    result = []

    if len(unique) == 6:
        for num in unique:
            copy_num.remove(num)
        pair_num = copy_num[0]
        get_card_by_number(all_cards, pair_num, result)
        rest = unique_lst.copy()
        rest.remove(pair_num)
        get_highest_single_card(all_cards, 3, result, rest)
        return(True, result)
    else:
        return(False, None)

def find_high_card(all_cards):
    numbers = get_numbers(all_cards)
    result = []
    get_highest_single_card(all_cards, 5, result, numbers)
    return (True, result)

def get_numbers_of_result(win, result, position):
    num = []
    for player in win:
#        print(player)
#        print(position)
#        print(result[player])
#        print(result[player][1])
#        print(result[player][1][position])
#        print(result[player][1][position][1])
        
        num.append(result[player][1][position][1])
    return num

def check_win(players, board = []):
    """
    players: list of tuples, each tuple is a player that contain two cards.
    like (('diamond', 11), ('spade', 4))

    board: list of tuples, each tuple is a card on the board
    like ('diamond', 11)
    """
    current_deck = create_deck()

    for player in players:
        for card in player:
            current_deck.remove(card)
    for card1 in board:
        current_deck.remove(card1)
    current_board = board.copy()

    while len(current_board) < 5:
        the_card = random.choice(current_deck)
        current_deck.remove(the_card)
        current_board.append(the_card)

    #print(current_board)
    winner = []
    combine = {}
    result = {}
    handlevel = []

    for player in players:
        all_cards = current_board.copy()
        for card in player:
            all_cards.append(card)
        combine[player] = all_cards

    for player, hand in combine.items():
        if check_flush(hand)[0] and check_straight(check_flush(hand)[3])[0]:
            result[player] = ('stright flush', check_straight(check_flush(hand)[3])[1], 9)
            handlevel.append(9)
        elif check_four(hand)[0]:
            result[player] = ('four of a kind', check_four(hand)[1], 8)
            handlevel.append(8)
        elif check_fullhouse(hand)[0]:
            result[player] = ('full house', check_fullhouse(hand)[1], 7)
            handlevel.append(7)
        elif check_flush(hand)[0]:
            result[player] = ('flush', check_flush(hand)[1], 6)
            handlevel.append(6)
        elif check_straight(hand)[0]:
            result[player] = ('straight', check_straight(hand)[1], 5)
            handlevel.append(5)
        elif check_three(hand)[0]:
            result[player] = ('three of a kind', check_three(hand)[1], 4)
            handlevel.append(4)
        elif check_two_pair(hand)[0]:
            result[player] = ('two pair', check_two_pair(hand)[1], 3)
            handlevel.append(3)
        elif check_pair(hand)[0]:
            result[player] = ('one pair', check_pair(hand)[1], 2)
            handlevel.append(2)
        else:
            result[player] = ('high card', find_high_card(hand)[1], 1)
            handlevel.append(1)
    #print(combine)
    #print(handlevel)
    strongest = max(handlevel)
    for player, rel in result.items():
        if result[player][2] == strongest:
            winner.append(player)

    count = 0
    #print("start")
    while (len(winner) > 1) and (count < 5):
        numbers = get_numbers_of_result(winner, result, count)
        num_max = max(numbers)
        winner_copy = winner.copy()
        for player in winner_copy:
            if result[player][1][count][1] != num_max:
                winner.remove(player)
        count += 1


    return (winner, result, current_board)

def send_card(player_num):
    result = []
    deck = create_deck()

    for num in range(player_num):
        player = []
        for i in range(2):
            card = random.choice(deck)
            deck.remove(card)
            player.append(card)
        result.append(tuple(player))
    return result

def run(player_num):
    players = send_card(player_num)
    winner, game_result, board = check_win(players, [])
    print("the board: ", board)
    print("=====================")
    print("player's hand: ")
    for i in range(player_num):
        print("player" + str(i) + "'s hand: ", players[i])
    print("=====================")
    print("there is " + str(len(winner)) + " winners: ")
    for player in winner:
        pos = players.index(player)
        print("player" + str(pos) + ": ", game_result[player][0], game_result[player][1])



#run(3)
#check_win([(('diamond', 2), ('diamond', 3))], [('diamond', 5)])
def calculate_win_rate(players, current_board, check_time):
    result = {}
    for player in players:
        result[player] = 0
    
    for i in range(check_time):
        winners = check_win(players, current_board)[0]
        total = len(winners)
        for winner in winners:
            result[winner] += 1 / total
    for player in players:
        result[player] = result[player] / check_time
    return result

players = [(('heart', 13), ('heart', 11)), (('heart', 12), ('spade', 8)) ]
board = []
print(calculate_win_rate(players, board, 1000))
#print(check_win(players, board)[1])

#all_cards = players = [('spade', 13), ('heart', 11), ('club', 14), ('spade', 8), ('heart', 14), ('diamond', 14), ('club', 3)]
#print(check_fullhouse(all_cards))        
    
    
    
    
    
    
    
    
    