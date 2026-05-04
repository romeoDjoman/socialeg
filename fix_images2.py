import re

def process_file(path):
    with open(path, 'r') as f:
        content = f.read()

    # analysis.expert?.avatarUrl != null
    content = re.sub(r'widget\.analysis\.expert\?\.avatarUrl != null', r'widget.analysis.expert?.avatarUrl?.isNotEmpty == true', content)
    content = re.sub(r'widget\.analysis\.expert\?\.avatarUrl == null', r'widget.analysis.expert?.avatarUrl?.isNotEmpty != true', content)

    content = re.sub(r'analysis\.expert\?\.avatarUrl != null', r'analysis.expert?.avatarUrl?.isNotEmpty == true', content)
    content = re.sub(r'analysis\.expert\?\.avatarUrl == null', r'analysis.expert?.avatarUrl?.isNotEmpty != true', content)

    with open(path, 'w') as f:
        f.write(content)

process_file('/Users/romy/Documents/work/projects/socialeg-flutter/lib/presentation/screens/tabs/box_tab.dart')
process_file('/Users/romy/Documents/work/projects/socialeg-flutter/lib/presentation/screens/analyses/analysis_reader_screen.dart')
print("Done")
