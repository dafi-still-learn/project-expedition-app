# MEMBUAT RATING KURIR

def rating_kurir(akumulasi):
    if akumulasi > 4.5:
        return "sangat baik"
    if akumulasi > 4.0:
        return "baik"
    if akumulasi > 3.0:
        return "cukup baik"
    if akumulasi > 2.5:
        return "kurang baik"
    if akumulasi > 2.0:
        return "kurang"
    if akumulasi < 2.0:
        return "sangat kurang"
         