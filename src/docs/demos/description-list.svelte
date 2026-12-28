<script lang="ts">
	import { Badge, Card, DescriptionList, Link } from '#lib';
</script>

<Card.Root class="w-full max-w-lg">
	<Card.Header><Card.Title>Order #1042</Card.Title></Card.Header>
	<Card.Content>
		<DescriptionList.Root>
			<DescriptionList.Item term="Status">
				<Badge.Root variant="success">Paid</Badge.Root>
			</DescriptionList.Item>
			<DescriptionList.Item term="Customer">
				<Link.Root href="mailto:maya@example.com">maya@example.com</Link.Root>
			</DescriptionList.Item>
			<DescriptionList.Item term="Shipping address">
				18 Harbour Street, Bristol BS1 5TY, United Kingdom
			</DescriptionList.Item>
			<DescriptionList.Item term="Total">$128.00</DescriptionList.Item>
		</DescriptionList.Root>
	</Card.Content>
</Card.Root>
