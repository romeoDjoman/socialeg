<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>{{ $document->title }}</title>
    <style>
        body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            font-size: 14px;
            line-height: 1.6;
            color: #333;
        }
        h1 {
            font-size: 24px;
            color: #111;
            text-align: center;
            margin-bottom: 5px;
        }
        .promulgation {
            text-align: center;
            font-style: italic;
            color: #666;
            margin-bottom: 30px;
        }
        h2 { font-size: 20px; color: #222; margin-top: 25px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
        h3 { font-size: 18px; color: #333; margin-top: 20px; }
        h4 { font-size: 16px; color: #444; margin-top: 15px; }
        h5 { font-size: 15px; color: #555; margin-top: 15px; }
        h6 { font-size: 14px; color: #666; margin-top: 15px; }
        .article-title {
            font-weight: bold;
            margin-top: 15px;
            margin-bottom: 5px;
        }
        .article-content {
            margin-bottom: 15px;
            text-align: justify;
        }
        .node-container {
            margin-bottom: 20px;
        }
        ul, ol {
            margin-top: 5px;
            margin-bottom: 10px;
            padding-left: 20px;
        }
    </style>
</head>
<body>

    <h1>{{ $document->title }}</h1>
    @if($document->promulgation_date)
        <div class="promulgation">Promulgué le : {{ $document->promulgation_date->format('d/m/Y') }}</div>
    @endif

    @foreach($tree as $node)
        @include('exports.partials.node', ['node' => $node, 'depth' => 2])
    @endforeach

</body>
</html>
