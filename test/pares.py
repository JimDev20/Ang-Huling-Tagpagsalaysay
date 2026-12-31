import sys
from PIL import Image
S=Image.new('RGB',(1688,1560))
for i,f in enumerate(sys.argv[2:]): S.paste(Image.open(f).convert('RGB').resize((1688,780)),(0,i*780))
S.save(sys.argv[1])
